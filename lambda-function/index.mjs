import 'dotenv/config'; // works with ES modules
import mysql from 'mysql2/promise';
import Stripe from 'stripe';

// RDS Proxy endpoint (NOT the RDS instance endpoint)
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT || 3306),
  ssl: 'Amazon RDS'
};
// Stripe init
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create table if not exists
const createPaymentsTableIfNotExists = async (connection) => {
    const createSql = `
    CREATE TABLE IF NOT EXISTS payments (
      id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL,
      customer_name VARCHAR(255),
      payment_date DATETIME,
      payment_method VARCHAR(50),
      payment_intent_id VARCHAR(255),
      payment_link VARCHAR(255),
      checkout_session_id VARCHAR(255),
      payment_status VARCHAR(50),
      payment_currency VARCHAR(10),
      amount_subtotal DECIMAL(12,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uniq_checkout_session (checkout_session_id),
      KEY idx_payment_intent (payment_intent_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

    await connection.execute(createSql);
};

export const handler = async (event) => {
    let connection;

    try {
        // Parse API Gateway body
        const parsed = JSON.parse(event.body);

        const checkoutSessionId = parsed.data.object.id;

        // Connect to RDS Proxy
        connection = await mysql.createConnection(dbConfig);

        // Ensure table exists
        await createPaymentsTableIfNotExists(connection);


        // Retrieve session from Stripe
        const session = await stripe.checkout.sessions.retrieve(checkoutSessionId);

        if (session.payment_status === 'paid') {

          const { email, name } = session.customer_details || {};
          const paymentDate = new Date(session.created * 1000);
          const paymentMethod = session.payment_method_types?.[0] || null;

          const result = await connection.execute(
            `
              INSERT INTO payments (
                email, customer_name, payment_date, payment_method,
                payment_intent_id, payment_link, checkout_session_id,
                payment_status, payment_currency, amount_subtotal, created_at
              )
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
              ON DUPLICATE KEY UPDATE email = VALUES(email);
            `,
            [
              email,
              name,
              paymentDate,
              paymentMethod,
              session.payment_intent,
              session.payment_link,
              session.id,
              session.payment_status,
              session.currency,
              session.amount_subtotal / 100,
            ]
          );

          return {
            statusCode: 200,
            body: JSON.stringify({ message: 'Payment processed successfully' })
          };
        } else {
          // Payment not completed but acknowledge webhook
          console.log("Webhook received but payment not completed.");
        }

    } catch (err) {
        console.error("❌ Lambda error", err);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: 'Internal error' }),
        };
    } finally {
        if (connection) await connection.end();
    }
};