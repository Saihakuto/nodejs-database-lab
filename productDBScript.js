// 1. สร้าง Database และ Collection (อัตโนมัติเมื่อ insert document แรก)
use('ProductDB');

// 2. INSERT - เพิ่มข้อมูล (Create)
db.products.insertOne({
    name: "iPhone 15",
    price: 35000,
    category: "Electronics",
    inStock: true,
    quantity: 10,
    createdAt: new Date()
});

db.products.insertMany([
    {
        name: "MacBook Pro",
        price: 65000,
        category: "Electronics", 
        inStock: true,
        quantity: 5,
        createdAt: new Date()
    },
    {
        name: "Nike Air Force",
        price: 3500,
        category: "Shoes",
        inStock: false,
        quantity: 0,
        createdAt: new Date()
    }
]);

// 3. FIND - ดึงข้อมูล (Read)
db.products.find();                          // ทั้งหมด
db.products.find({category: "Electronics"}); // ตามเงื่อนไข
db.products.find({price: {$gt: 10000}});    // ราคามากกว่า 10000
db.products.find({}, {name: 1, price: 1});  // เฉพาะ field ที่ต้องการ

// 4. UPDATE - แก้ไขข้อมูล (Update)
db.products.updateOne(
    {name: "iPhone 15"},
    {$set: {price: 32000, quantity: 8}}
);

db.products.updateMany(
    {category: "Electronics"},
    {$set: {inStock: true}}
);

// 5. DELETE - ลบข้อมูล (Delete)
db.products.deleteOne({name: "Nike Air Force"});
db.products.deleteMany({inStock: false});

// 6. การ Query ขั้นสูง
db.products.aggregate([
    {$group: {_id: "$category", total: {$sum: "$quantity"}}}
]);

db.products.find().sort({price: -1});        // เรียงลำดับ
db.products.find().limit(5);                 // จำกัดผลลัพธ์