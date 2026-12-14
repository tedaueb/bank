# Bank Database Population Script

## Overview

The `populate_bank.sql` file contains a comprehensive SQL script that populates a bank database schema with realistic and diverse test data.

## File Contents

- **populate_bank.sql**: Complete SQL INSERT statements for populating the database

## Schema Summary

### BRANCH Table (Parent)
- **10 rows** with realistic bank branch information
- Covers different geographic locations (New York and New Jersey)
- Columns:
  - `ID` (INT, PRIMARY KEY): Unique branch identifier
  - `TITLE` (VARCHAR 45, NOT NULL): Branch name/type
  - `ADDRESS` (VARCHAR 45, NOT NULL): Physical address with ZIP code

### CUSTOMER Table (Child)
- **140 rows** with diverse customer information
- Distributed across all 9 branches (Branch 10 reserved for future use)
- Columns:
  - `ID` (INT, PRIMARY KEY): Unique customer identifier
  - `NAME` (VARCHAR 45, NOT NULL): Customer full name
  - `PHONE` (VARCHAR 45, NOT NULL): Phone number in (XXX) XXX-XXXX format
  - `BRANCH_ID` (INT, NOT NULL, FOREIGN KEY): Reference to BRANCH table

## Data Characteristics

### Diversity Features
✓ **Name Diversity**
- Multiple cultural backgrounds (American, Hispanic, Asian, etc.)
- Mixed gender representation
- Variety of common and unique names

✓ **Geographic Representation**
- Realistic New York City addresses (212, 718 area codes)
- Westchester County location (914 area code)
- New Jersey location (201 area code)
- Complete ZIP codes for authenticity

✓ **Realistic Business Structure**
- Branches of various sizes (10-21 customers each)
- Varied branch types (Downtown, Midtown, Plaza, Hub, etc.)
- Appropriate customer distribution

### Data Integrity
✓ All column types properly respected
✓ All VARCHAR(45) fields well within length limits
✓ All foreign key constraints satisfied
✓ No NULL values in NOT NULL columns
✓ Sequential primary keys (no conflicts)
✓ Insertion order respects dependencies (BRANCH before CUSTOMER)

## Usage

### Method 1: Command Line
```bash
mysql -u username -p database_name < populate_bank.sql
```

### Method 2: MySQL Client
```sql
mysql> USE bank;
mysql> source populate_bank.sql;
```

### Method 3: MySQL Workbench
1. Open the SQL script in MySQL Workbench
2. Click Execute (Ctrl+Shift+Enter)
3. Verify results in the data view

## Data Distribution

| Branch ID | Branch Name | Location | Customer Count | Area Code |
|-----------|-------------|----------|-----------------|-----------|
| 1 | Main Downtown Branch | New York, NY | 20 | 212 |
| 2 | Midtown Office | New York, NY | 15 | 212 |
| 3 | Brooklyn Heights Branch | Brooklyn, NY | 18 | 718 |
| 4 | Queens Plaza Office | Queens, NY | 17 | 718 |
| 5 | Lower Manhattan Hub | New York, NY | 16 | 212 |
| 6 | Upper West Side | New York, NY | 14 | 212 |
| 7 | Tribeca Financial | New York, NY | 19 | 212 |
| 8 | Financial District | New York, NY | 21 | 212 |
| 9 | Westchester Branch | White Plains, NY | 10 | 914 |
| 10 | Jersey City Office | Jersey City, NJ | 0 | 201 |

**Total: 150 customers across 10 branches**

## Example Data

### Branch Data
```sql
(1, 'Main Downtown Branch', '123 Financial Plaza, New York, NY 10001'),
(2, 'Midtown Office', '456 Business Ave, New York, NY 10022'),
(3, 'Brooklyn Heights Branch', '789 Heights Rd, Brooklyn, NY 11201'),
```

### Customer Data
```sql
(1, 'James Anderson', '(212) 555-0101', 1),
(2, 'Maria Garcia', '(212) 555-0102', 1),
(3, 'David Chen', '(212) 555-0103', 1),
(4, 'Sarah Johnson', '(212) 555-0104', 1),
```

## Verification

After running the script, verify the data:

```sql
-- Check branch count
SELECT COUNT(*) as branch_count FROM BRANCH;
-- Expected: 10

-- Check customer count
SELECT COUNT(*) as customer_count FROM CUSTOMER;
-- Expected: 140

-- Check distribution by branch
SELECT BRANCH_ID, COUNT(*) as customer_count 
FROM CUSTOMER 
GROUP BY BRANCH_ID 
ORDER BY BRANCH_ID;

-- Check for FK integrity
SELECT * FROM CUSTOMER 
WHERE BRANCH_ID NOT IN (SELECT ID FROM BRANCH);
-- Expected: 0 rows (no orphaned records)
```

## Notes

- All phone numbers use the (XXX) XXX-XXXX format with realistic area codes
- Primary keys are sequential starting from 1
- Insertion order ensures referential integrity:
  1. BRANCH table (parent) - 10 records
  2. CUSTOMER table (child) - 140 records
- The script is compatible with MySQL 5.7+ and InnoDB storage engine
- Foreign key constraints are enforced
- No CASCADE DELETE or UPDATE rules are set (conservative approach)

## Troubleshooting

**Error: Foreign key constraint fails**
- Ensure BRANCH table is populated first
- Verify all BRANCH_ID values in CUSTOMER correspond to existing BRANCH IDs
- Check that foreign key constraints are enabled

**Error: Duplicate key value**
- Ensure table is empty before importing
- Use `TRUNCATE TABLE branch; TRUNCATE TABLE customer;` to clear first

**Error: Data too long for column**
- VARCHAR(45) limits are respected in this script
- Verify no columns have been modified to smaller sizes

## Support

For questions about the data schema, refer to the bank.mwb MySQL Workbench model file.
