# Architecture & Design Patterns - Full-Stack Analytics Dashboard

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                               ↓
┌─────────────────────────────────────────────────────────────────┐
│                      NGINX (Reverse Proxy)                       │
│              Rate Limiting | Load Balancing | SSL                │
└───────────────┬─────────────────────┬───────────────────────────┘
                │                     │
        ┌───────┴───────┐     ┌──────┴──────┐
        │               │     │             │
        ↓               ↓     ↓             ↓
┌──────────────┐ ┌─────────────────┐ ┌──────────────────┐
│   FRONTEND   │ │   BACKEND-NODE  │ │  BACKEND-PYTHON  │
│   (React.js) │ │  (Express API)  │ │    (FastAPI)     │
│              │ │                 │ │                  │
│ • Dashboard  │ │ • Controllers   │ │ • Strategies     │
│ • Charts     │ │ • Services      │ │ • Factory        │
│ • Redux      │ │ • Repositories  │ │ • Command        │
│ • Filters    │ │ • Events        │ │ • Observer       │
└──────┬───────┘ └────────┬────────┘ └────────┬─────────┘
       │                  │                    │
       │                  ↓                    ↓
       │         ┌────────────────┐   ┌───────────────┐
       │         │   POSTGRESQL   │   │     REDIS     │
       │         │   (Database)   │   │    (Cache)    │
       │         └────────────────┘   └───────────────┘
       │                  ↓
       │         ┌────────────────┐
       │         │   RABBITMQ     │
       │         │ (Message Queue)│
       └─────────→────────────────┘
```

## 🎨 Design Patterns Implementation

### 1. Frontend Architecture (React.js)

#### Pattern: Container-Presenter (MVVM)
```
┌──────────────────────────────────────┐
│      DashboardContainer (Container)  │
│  • Fetches data from API             │
│  • Manages state with Redux          │
│  • Handles business logic            │
└─────────┬────────────────────────────┘
          │ Props (data)
          ↓
┌──────────────────────────────────────┐
│        Chart Components (Presenter)  │
│  • LineChart                         │
│  • BarChart                          │
│  • PieChart                          │
│  • Pure UI rendering                 │
└──────────────────────────────────────┘
```

#### Pattern: Observer (Redux Store)
```
┌──────────────────────────────────────┐
│           Redux Store (Subject)       │
│  State: {                            │
│    analytics: {...},                 │
│    kpis: [...],                      │
│    filters: {...}                    │
│  }                                   │
└─────────┬────────────────────────────┘
          │ Subscribe
          ↓
┌──────────────────────────────────────┐
│     Components (Observers)           │
│  • DashboardContainer                │
│  • FilterPanel                       │
│  • Chart Components                  │
│  (React when state changes)          │
└──────────────────────────────────────┘
```

#### Pattern: Factory (Chart Creation)
```javascript
// Factory Pattern: Dynamic chart creation
const createChart = (type, data) => {
  switch(type) {
    case 'line': return <LineChart data={data} />;
    case 'bar': return <BarChart data={data} />;
    case 'pie': return <PieChart data={data} />;
    default: return null;
  }
};
```

### 2. Backend Node.js Architecture

#### Pattern: Layered Architecture
```
┌─────────────────────────────────────────┐
│      Controller Layer                   │
│  • dashboardController.ts               │
│  • Handles HTTP requests                │
│  • Input validation                     │
└──────────────┬──────────────────────────┘
               │ Calls
               ↓
┌─────────────────────────────────────────┐
│      Service Layer                      │
│  • reportService.ts                     │
│  • Business logic                       │
│  • Strategy pattern                     │
└──────────────┬──────────────────────────┘
               │ Uses
               ↓
┌─────────────────────────────────────────┐
│      Repository Layer                   │
│  • analyticsRepo.ts                     │
│  • Database abstraction                 │
│  • Data access logic                    │
└─────────────────────────────────────────┘
```

#### Pattern: Strategy (Report Generation)
```typescript
interface ReportStrategy {
  generate(data: any): any;
}

class DailyReportStrategy implements ReportStrategy {
  generate(data) { /* Daily aggregation */ }
}

class WeeklyReportStrategy implements ReportStrategy {
  generate(data) { /* Weekly aggregation */ }
}

class ReportService {
  private strategies = new Map([
    ['daily', new DailyReportStrategy()],
    ['weekly', new WeeklyReportStrategy()]
  ]);
  
  generateReport(type: string) {
    const strategy = this.strategies.get(type);
    return strategy.generate(data);
  }
}
```

#### Pattern: Observer (Event Emitter)
```typescript
// Event Emitter Pattern
class AnalyticsEventEmitter extends EventEmitter {
  constructor() {
    super();
    this.on('data:ingested', this.notifyPythonService);
  }
  
  async notifyPythonService(data) {
    await axios.post('python-service/process', data);
  }
}

// Usage
eventEmitter.emit('data:ingested', newData);
```

#### Pattern: Repository
```typescript
// Repository Pattern
class AnalyticsRepository {
  async fetchAnalytics(filters) {
    // Database queries abstracted
    return await this.db.query('SELECT * FROM analytics...');
  }
  
  async saveData(data) {
    // Insert abstracted
    return await this.db.insert('analytics', data);
  }
}
```

### 3. Backend Python Architecture

#### Pattern: Strategy (Analytics Methods)
```python
class AnalyticsStrategy(ABC):
    @abstractmethod
    def analyze(self, data, parameters):
        pass

class TrendAnalysis(AnalyticsStrategy):
    def analyze(self, data, parameters):
        # Linear regression trend detection
        slope = np.polyfit(x, y, 1)[0]
        return {"direction": "increasing" if slope > 0 else "decreasing"}

class GrowthAnalysis(AnalyticsStrategy):
    def analyze(self, data, parameters):
        # Period-over-period growth
        growth_rate = (final - initial) / initial * 100
        return {"growth_rate": growth_rate}

# Usage
strategies = {
    "trend": TrendAnalysis(),
    "growth": GrowthAnalysis()
}
result = strategies[type].analyze(data)
```

#### Pattern: Factory (Pipeline Creation)
```python
class AnalyticsPipelineFactory:
    def __init__(self):
        self._pipelines = {
            "cleaning": DataCleaningPipeline(),
            "aggregation": AggregationPipeline(),
            "transformation": TransformationPipeline()
        }
    
    def create_pipeline(self, pipeline_type):
        return self._pipelines[pipeline_type]
    
    def execute_pipeline_chain(self, data, types):
        result = data
        for ptype in types:
            pipeline = self.create_pipeline(ptype)
            result = pipeline.execute(result)
        return result
```

#### Pattern: Command (Async Jobs)
```python
class Command(ABC):
    @abstractmethod
    def execute(self): pass
    
    @abstractmethod
    def undo(self): pass

class AnalyticsCommand(Command):
    def __init__(self, data, analytics_type):
        self.data = data
        self.analytics_type = analytics_type
    
    def execute(self):
        # Perform analytics computation
        return self.compute_analytics()
    
    def undo(self):
        # Rollback computation
        self.result = None

# Command Invoker (for queue processing)
class CommandInvoker:
    def execute_command(self, command):
        result = command.execute()
        self.history.append(command)
        return result
```

#### Pattern: Observer (Pub/Sub)
```python
class Observer(ABC):
    @abstractmethod
    def update(self, data): pass

class DataProcessor(Observer):
    def update(self, data):
        print(f"Processing data: {data}")
        self.process(data)

class AlertSystem(Observer):
    def update(self, data):
        if data['value'] > threshold:
            self.send_alert(data)

class Subject:
    def __init__(self):
        self._observers = []
    
    def attach(self, observer):
        self._observers.append(observer)
    
    def notify(self, data):
        for observer in self._observers:
            observer.update(data)

# Usage
subject = AnalyticsObserver()
subject.attach(DataProcessor())
subject.attach(AlertSystem())
subject.notify(new_data)
```

## 🔄 Data Flow Architecture

### 1. Data Ingestion Flow
```
User Action (Frontend)
    ↓
POST /api/dashboard/ingest (Node.js)
    ↓
reportService.ingestData()
    ↓
analyticsRepo.saveData() → PostgreSQL
    ↓
eventEmitter.emit('data:ingested')
    ↓
POST /api/analytics/process (Python)
    ↓
Observer.notify() → All Observers Process Data
```

### 2. Analytics Query Flow
```
User Request (Frontend)
    ↓
GET /api/dashboard/analytics (Node.js)
    ↓
reportService.getAnalyticsData()
    ↓
Redis Check (Cache)
    ├─ Hit → Return Cached Data
    └─ Miss ↓
analyticsRepo.fetchAnalytics()
    ↓
PostgreSQL Query
    ↓
Transform Data
    ↓
Cache in Redis (TTL: 5 min)
    ↓
Return to Frontend
    ↓
Redux Store Update
    ↓
Components Re-render
```

### 3. Report Generation Flow
```
User Request Report (Frontend)
    ↓
GET /api/dashboard/report/:type (Node.js)
    ↓
reportService.generateReport(type)
    ↓
Strategy Pattern: Select Strategy
    ├─ daily → DailyReportStrategy
    ├─ weekly → WeeklyReportStrategy
    └─ custom → CustomReportStrategy
    ↓
Strategy.generate(data)
    ↓
Return Report to Frontend
```

### 4. Real-time Analytics Computation Flow
```
Data Event
    ↓
RabbitMQ Queue
    ↓
Python Consumer (Command Pattern)
    ↓
AnalyticsCommand.execute()
    ↓
Strategy Pattern: Select Analytics Type
    ├─ trend → TrendAnalysis
    ├─ growth → GrowthAnalysis
    ├─ kpi → KPIAnalysis
    └─ anomaly → AnomalyDetection
    ↓
Compute Results
    ↓
Cache in Redis
    ↓
Notify Node.js (Event Emitter)
    ↓
WebSocket/SSE to Frontend (Future)
```

## 📊 Database Schema Design

```
┌─────────────────┐     ┌──────────────────┐
│     users       │────→│ analytics_events │
└─────────────────┘     └──────────────────┘
        │                        │
        │                        │
        ↓                        ↓
┌─────────────────┐     ┌──────────────────┐
│    reports      │     │     metrics      │
└─────────────────┘     └──────────────────┘
        │
        ↓
┌─────────────────┐
│      kpis       │
└─────────────────┘
```

## 🔐 Security Architecture

```
┌────────────────────────────────────────┐
│           Security Layers              │
├────────────────────────────────────────┤
│ 1. Nginx                               │
│    • Rate Limiting (10 req/s)          │
│    • DDoS Protection                   │
│    • SSL/TLS Termination               │
├────────────────────────────────────────┤
│ 2. CORS (Backend)                      │
│    • Whitelisted origins               │
│    • Credential handling               │
├────────────────────────────────────────┤
│ 3. Input Validation                    │
│    • Pydantic (Python)                 │
│    • Express Middleware (Node.js)      │
├────────────────────────────────────────┤
│ 4. Authentication (JWT)                │
│    • Token-based auth                  │
│    • Refresh tokens                    │
├────────────────────────────────────────┤
│ 5. Database                            │
│    • Parameterized queries             │
│    • Connection pooling                │
│    • Encrypted at rest                 │
└────────────────────────────────────────┘
```

## 🚀 Deployment Architecture (Production)

```
┌──────────────────────────────────────────────────────┐
│                    AWS Cloud                         │
├──────────────────────────────────────────────────────┤
│                                                      │
│  ┌─────────────┐         ┌──────────────┐          │
│  │ CloudFront  │────────→│   S3 Bucket  │          │
│  │    (CDN)    │         │  (Frontend)  │          │
│  └─────────────┘         └──────────────┘          │
│         │                                            │
│         ↓                                            │
│  ┌─────────────────────────────────────┐            │
│  │    Application Load Balancer        │            │
│  └──────────────┬──────────────────────┘            │
│                 │                                    │
│       ┌─────────┴──────────┐                        │
│       ↓                    ↓                        │
│  ┌──────────┐         ┌──────────┐                 │
│  │ ECS Task │         │ ECS Task │                 │
│  │ (Node.js)│         │ (Python) │                 │
│  └──────────┘         └──────────┘                 │
│       │                    │                        │
│       ↓                    ↓                        │
│  ┌─────────────────────────────────┐               │
│  │         Amazon RDS               │               │
│  │       (PostgreSQL)               │               │
│  └─────────────────────────────────┘               │
│                                                     │
│  ┌─────────────┐      ┌─────────────┐             │
│  │ ElastiCache │      │  Amazon MQ  │             │
│  │   (Redis)   │      │ (RabbitMQ)  │             │
│  └─────────────┘      └─────────────┘             │
└──────────────────────────────────────────────────────┘
```

## 📈 Performance Optimization Strategies

1. **Caching Strategy**
   - Redis for analytics data (TTL: 5 min)
   - Browser caching for static assets
   - CDN for global distribution

2. **Database Optimization**
   - Indexes on frequently queried columns
   - Connection pooling
   - Query optimization
   - Partitioning for large tables

3. **API Optimization**
   - Rate limiting
   - Response compression (gzip)
   - Pagination for large datasets
   - Async processing for heavy computations

4. **Frontend Optimization**
   - Code splitting
   - Lazy loading
   - Memoization (React.memo)
   - Virtualization for large lists

## 🎯 Design Patterns Summary

| Pattern | Location | Purpose |
|---------|----------|---------|
| **Container-Presenter** | Frontend | Separate data logic from UI |
| **Observer** | Frontend (Redux), Backend (Events), Python (Pub/Sub) | State management and event handling |
| **Factory** | Frontend (Charts), Python (Pipelines) | Dynamic object creation |
| **Strategy** | Backend (Reports), Python (Analytics) | Interchangeable algorithms |
| **Command** | Python | Encapsulate operations for async execution |
| **Repository** | Backend Node.js | Database abstraction |
| **Layered Architecture** | Backend Node.js | Separation of concerns |

---

This architecture provides:
✅ Scalability
✅ Maintainability  
✅ Testability
✅ Flexibility
✅ Performance
✅ Security
