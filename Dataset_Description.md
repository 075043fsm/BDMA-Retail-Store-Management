# Dataset Description: RetailHub

## 1. Dataset Overview

The RetailHub project uses a simulated dataset representing the operations of a fictional retail store.

The proposed dataset contains 430 records distributed across three MongoDB collections.

| Collection | Number of Records |
|---|---:|
| Customers | 100 |
| Products | 30 |
| Orders | 300 |
| **Total** | **430** |

## 2. Collection Details

### Customers
Contains 100 simulated customer records, including:
- Customer identification
- Customer names
- Contact information
- City
- Registration date

### Products
Contains 30 simulated product records, including:
- Product identification
- Product names
- Product categories
- Selling prices
- Available stock quantities

### Orders
Contains 300 simulated transaction records, including:
- Order identification
- Customer references
- Transaction dates
- Purchased products
- Order amounts
- Payment status

## 3. Data Characteristics

The dataset is designed to represent a small-to-medium-sized retail business.

It includes:
- Multiple product categories.
- Customers from different locations.
- Multiple orders associated with individual customers.
- Orders containing multiple products.
- Different payment statuses.
- Varying product prices and inventory levels.

## 4. Intended Analytical Applications

The dataset supports the following analytical exercises:

1. Customer distribution by location.
2. Product price and inventory analysis.
3. Total revenue calculation.
4. Sales analysis by payment status.
5. Identification of high-value customers.
6. Product-wise sales quantity analysis.
7. Identification of products with low stock.

## 5. Dataset Limitations

The dataset is synthetic and created for academic demonstration.

The proposed record counts describe the intended dataset structure. They should not be interpreted as records actually inserted into or verified within a MongoDB database.

---

**Dataset type:** Simulated academic data  
**Business:** RetailHub  
**Course:** Big Data Management & Analytics
