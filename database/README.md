# Database Setup for Full-Stack Analytics Dashboard

This directory contains the necessary files and documentation for setting up the database used in the Full-Stack Analytics Dashboard project.

## Migrations

The `migrations` folder includes SQL scripts that are used to initialize and manage the database schema. The `init.sql` file contains the SQL commands required to set up the initial database structure, including tables and relationships.

## Database Configuration

Ensure that you have the appropriate database management system (DBMS) installed and configured. This project supports both PostgreSQL and MongoDB, so choose the one that best fits your needs.

## Running Migrations

To set up the database, execute the SQL commands in `init.sql` using your preferred database client or command line tool. For example, if you are using PostgreSQL, you can run:

```bash
psql -U your_username -d your_database -f migrations/init.sql
```

Replace `your_username` and `your_database` with your actual database username and database name.

## Additional Information

Refer to the documentation in the respective backend folders for details on how the database interacts with the Node.js and Python services.