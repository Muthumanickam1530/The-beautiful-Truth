const express = require("express")
const cors = require("cors")

const port = 6000
const app = express()

app.use(cors())
app.use(express.json())




const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const { data } = require("react-router-dom")
const uri = "mongodb+srv://suryarathinam975_db_user:thebeautfulltruth@cluster0.kafnmid.mongodb.net/?appName=Cluster0";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    const bookproduct = client.db("thebeautfulltruth").collection("product")

    app.post("/firstproduct", async (req, res) => {
      const data = req.body;
      const result = await bookproduct.insertOne(data)
      res.send(result)
    })

    app.post("/firstproducts", async (req, res) => {
      const data = req.body;
      const result = await bookproduct.insertOne(data)
      res.send(result)
    })

    app.get("/getproducts", async (req, res) => {
      const data = await bookproduct.find()
      const result = await data.toArray()
      res.send(result)
    })

    app.get("/getoneproduct/:id", async (req, res) => {
      const id = await req.params.id;
      const obid = { _id: new ObjectId(id) }
      const data = await bookproduct.findOne(obid)
      res.send(data)
    })


    app.delete("/delproduct/:id", async (req, res) => {
      const id = await req.params.id;
      const obid = { _id: new ObjectId(id) }
      const result = await bookproduct.deleteOne(obid)
      res.send(result)
    })

    app.patch("/editproduct/:id", async (req, res) => {
      const id = await req.params.id;
      const obid = { _id: new ObjectId(id) }
      const data = req.body;
      const editdata = { $set: { ...data } }
      const Options = { upsert: true }
      const result = await bookproduct.updateOne(obid, editdata, Options)
      res.send(result)
    })

    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);



app.listen(port, () => {
  console.log("Running on port", port)
})