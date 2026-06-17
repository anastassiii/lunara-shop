import { productSchema } from "../validation/product.schema.js";
import { prisma } from "../prisma/client.js";


export async function getProducts(req, res) {
  try {
    const { category, min, max, page = 1, limit = 6 } = req.query;

    const filters = {};

    if (category) {
      filters.category = category;
    }

    if (min || max) {
      filters.price = {};

      if (min) filters.price.gte = Number(min);
      if (max) filters.price.lte = Number(max);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const products = await prisma.product.findMany({
      where: filters,
      orderBy: {
        createdAt: "desc",
      },
      skip,
      take: Number(limit),
    });

    const total = await prisma.product.count({
      where: filters,
    });

    res.json({
      data: products,
      meta: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
}



export async function getProduct(req,res){

 try {

 const {id}=req.params;


 const product = await prisma.product.findUnique({
   where:{
    id
   }
 });


 if(!product){
   return res.status(404).json({
    error:"Product not found"
   })
 }


 res.json(product);


 } catch(error){

 res.status(500).json({
  error:"Server error"
 })

 }

}

export async function createProduct(req, res) {
  try {
    const result = productSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Validation error",
        details: result.error.flatten(),
      });
    }

    const product = await prisma.product.create({
      data: result.data,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
}


export async function updateProduct(req, res) {
  try {
    const { id } = req.params;

    const result = productSchema.partial().safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Validation error",
        details: result.error.flatten(),
      });
    }

    const product = await prisma.product.update({
      where: { id },
      data: result.data,
    });

    res.json(product);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
}




export async function deleteProduct(req,res){

 try {

  const {id}=req.params;


  await prisma.product.delete({
    where:{
      id
    }
  });


  res.json({
    message:"Product deleted"
  });


 } catch(error){

  res.status(500).json({
    error:error.message
  });

 }

}