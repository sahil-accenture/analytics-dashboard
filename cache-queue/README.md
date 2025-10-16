# Full-Stack Analytics Dashboard - Cache and Queue Documentation

This directory contains the configuration files and documentation related to the caching and queuing mechanisms used in the Full-Stack Analytics Dashboard project.

## Overview

In this project, we utilize Redis and RabbitMQ to enhance the performance and scalability of our analytics dashboard. 

### Redis

Redis is used as an in-memory data store to cache frequently accessed data, reducing the load on the database and improving response times for users. The configuration file for Redis can be found in the `redis-config` directory.

### RabbitMQ

RabbitMQ is employed as a message broker to facilitate asynchronous communication between the Node.js backend and the Python analytics service. This allows for real-time data processing and ensures that the system can handle high volumes of data ingestion without blocking the main application flow. The configuration file for RabbitMQ is located in the `rabbitmq-config` directory.

## Configuration Files

- **Redis Configuration**: Located at `redis-config/redis.conf`
- **RabbitMQ Configuration**: Located at `rabbitmq-config/rabbitmq.conf`

## Usage

To set up the caching and queuing services, ensure that both Redis and RabbitMQ are installed and running. You can use the provided configuration files to customize the settings as needed.

## Additional Information

For more details on how to integrate caching and queuing into your application, refer to the documentation for Redis and RabbitMQ.