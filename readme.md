# Payment Microservice

A serverless payment processing microservice built with Next.js frontend and AWS Lambda backend, integrated with Stripe for payments and RDS for data storage.

## Architecture Overview

The application follows a serverless architecture with the following flow:

1. **Frontend**: Next.js application hosted on AWS S3
2. **Payment Processing**: Stripe handles payment processing
3. **Webhook Handling**: Stripe webhooks trigger AWS Lambda function via HTTP endpoint
4. **Data Storage**: Lambda function writes payment data to AWS RDS database

### Flow Diagram

```
Frontend (S3) → Stripe Payment → Webhook → API Gateway → Lambda → RDS
```

## Project Structure

```
├── frontend/          # Next.js frontend application
│   ├── app/          # Next.js app directory
│   ├── infra/        # Terraform infrastructure code
│   └── public/       # Static assets
├── lambda-function/  # AWS Lambda function code
├── screenshots/      # AWS Console screenshots
└── readme.md         # This file
```

## Technologies Used

- **Frontend**: Next.js, TypeScript, Tailwind CSS
- **Backend**: AWS Lambda (Node.js)
- **Database**: AWS RDS
- **Payment**: Stripe
- **Infrastructure**: Terraform
- **Hosting**: AWS S3, API Gateway, AWS Lambda

## Prerequisites

- Node.js (v18 or higher)
- AWS CLI configured
- Terraform
- Stripe account and API keys
- AWS account with appropriate permissions

## Setup and Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd pay-microservice
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file with your Stripe publishable key and frontend URL:

```env
STRIPE_SECRET_KEY=pk_test_...
NEXT_PUBLIC_SITE_URL=https://abc.com 
```

### 3. Lambda Function Setup

```bash
cd ../lambda-function
npm install
```
##### <b><u>For storing environment variables in lambda</u></b>
```env
DB_HOST=payment-db.cjm4o......
DB_USER=username
DB_PASSWORD=password
DB_NAME=db_name
DB_PORT=3306
STRIPE_SECRET_KEY=sk_test_.......
```

### 4. Infrastructure Setup

The frontend infrastructure is defined using Terraform in `frontend/infra/main.tf`. Update the variables as needed.

The backend infrastructure is defined using Terraform in `lambda-function/infra/main.tf`.

## Deployment

### 1. Deploy Infrastructure

#### Frontend
```bash
cd frontend/infra
terraform init
terraform plan
terraform apply
```


#### Backend (Lambda)

```bash
cd lambda-function/infra
terraform init
terraform plan
terraform apply
```

## Screenshots

Screenshots of AWS infrastructure components are available in the `screenshots/` directory:

- API Gateway configuration
- Lambda function setup
- RDS database instance
- S3 bucket configuration
- And more...

## Preview of the screenshots


##### <u><b>NAT Gateway</b></u>
<img src="screenshots/Screenshot 2025-12-17 204534.png" alt="Screenshot 1" width="600"><br>

##### <u><b>Lambda code</b></u>
<img src="screenshots/Screenshot 2025-12-17 204629.png" alt="Screenshot 2" width="600"><br>

##### <u><b>Security Groups</b></u>
<img src="screenshots/Screenshot 2025-12-17 204818.png" alt="Screenshot 3" width="600"><br>

##### <u><b>Route Tables</b></u>
<img src="screenshots/Screenshot 2025-12-17 204834.png" alt="Screenshot 4" width="600"><br>

##### <u><b>Database(MySQL)</b></u>
<img src="screenshots/Screenshot 2025-12-17 204847.png" alt="Screenshot 5" width="600"><br>

##### <u><b>Log Groups(Cloudwatch)</b></u>
<img src="screenshots/Screenshot 2025-12-17 204910.png" alt="Screenshot 6" width="600"><br>

##### <u><b>VPC</b></u>
<img src="screenshots/Screenshot 2025-12-17 204934.png" alt="Screenshot 7" width="600"><br>

##### <u><b>Lambda Permissions</b></u>
<img src="screenshots/Screenshot 2025-12-17 204951.png" alt="Screenshot 8" width="600"><br>


##### <u><b>Frontend Payment page</b></u>
<img src="screenshots/Screenshot 2025-12-19 172147.png" alt="Screenshot 8" width="600"><br>
<img src="screenshots/Screenshot 2025-12-19 172224.png" alt="Screenshot 9" width="600"><br>

##### <u><b>Stripe webhook response</b></u>
<img src="screenshots/Screenshot 2025-12-17 212959.png" alt="Screenshot 10" width="600">

## Configuration

### Environment Variables

#### Frontend (.env.local)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `STRIPE_SECRET_KEY`: Stripe secret key

#### Lambda Environment Variables
- `DB_HOST`: RDS database host
- `DB_USER`: Database username
- `DB_PASSWORD`: Database password
- `DB_NAME`: Database name
- `DB_PORT`: Database port
- `STRIPE_SECRET_KEY`: Stripe webhook secret

## Usage

1. Access the frontend application via the S3 static website URL
2. Initiate payment through the frontend
3. Stripe processes the payment
4. Webhook triggers Lambda function
5. Lambda writes payment data to RDS

## API Endpoints

### Frontend API Routes

- `POST /api/create-payment`: Creates a Stripe payment intent

### Lambda Function

- Triggered by Stripe webhooks via API Gateway
- Processes payment confirmation and updates database