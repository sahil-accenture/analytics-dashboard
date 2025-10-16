import { MongoClient, Db, Collection, ObjectId } from 'mongodb';

export class AnalyticsRepo {
    private client: MongoClient;
    private db: Db | null = null;
    private connectionUrl: string;
    private dbName: string;

    constructor() {
        this.connectionUrl = process.env.MONGODB_URL || 'mongodb://localhost:27017/';
        this.dbName = process.env.DB_NAME || 'analytics_dashboard';
        this.client = new MongoClient(this.connectionUrl);
    }

    private async connect(): Promise<Db> {
        if (!this.db) {
            await this.client.connect();
            this.db = this.client.db(this.dbName);
            console.log('✅ Connected to MongoDB');
        }
        return this.db;
    }

    private async getCollection(collectionName: string): Promise<Collection> {
        const db = await this.connect();
        return db.collection(collectionName);
    }

    async getData(filters: any): Promise<any> {
        try {
            const collection = await this.getCollection('analytics');
            const data = await collection.find(filters).toArray();
            return data;
        } catch (error) {
            console.error('❌ Error fetching data from MongoDB:', error);
            throw error;
        }
    }

    async getAnalyticsData(filters: any): Promise<any> {
        return this.getData(filters);
    }

    async saveAnalyticsData(data: any): Promise<void> {
        try {
            const collection = await this.getCollection('analytics');
            await collection.insertOne({
                ...data,
                createdAt: new Date(),
            });
            console.log('✅ Data saved to MongoDB');
        } catch (error) {
            console.error('❌ Error saving data to MongoDB:', error);
            throw error;
        }
    }

    async deleteAnalyticsData(id: string): Promise<void> {
        try {
            const collection = await this.getCollection('analytics');
            await collection.deleteOne({ _id: new ObjectId(id) });
            console.log('✅ Data deleted from MongoDB');
        } catch (error) {
            console.error('❌ Error deleting data from MongoDB:', error);
            throw error;
        }
    }

    async close(): Promise<void> {
        if (this.client) {
            await this.client.close();
            console.log('✅ MongoDB connection closed');
        }
    }

    // Add more methods as needed for your analytics operations
}

export default new AnalyticsRepo();