# SmartMeal — Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ RefreshToken : has
    User ||--o{ MessMember : "joins as"
    User ||--o{ Notification : receives
    User ||--o{ AuditLog : performs

    Mess ||--|| MessSettings : configures
    Mess ||--o{ MessMember : contains
    Mess ||--o{ Invitation : issues
    Mess ||--o{ Meal : tracks
    Mess ||--o{ MealMenu : defines
    Mess ||--o{ Deposit : collects
    Mess ||--o{ BazarTrip : records
    Mess ||--o{ ExpenseCategory : owns
    Mess ||--o{ Expense : incurs
    Mess ||--o{ Transaction : logs
    Mess ||--o{ MonthlySettlement : closes
    Mess ||--o{ Announcement : publishes
    Mess ||--o{ AuditLog : records

    Role ||--o{ MessMember : "assigned to"
    Role }o--o{ Permission : grants

    MessMember ||--o{ Meal : "books (max 2/day)"
    MessMember ||--o{ Deposit : submits
    MessMember ||--o{ BazarTrip : shops
    MessMember ||--o{ Expense : "pays / assigned"
    MessMember ||--o{ Transaction : "ledger for"
    MessMember ||--o{ SettlementItem : "settled in"

    BazarTrip ||--o{ BazarItem : contains
    ExpenseCategory ||--o{ Expense : categorizes
    MonthlySettlement ||--o{ SettlementItem : includes
```

