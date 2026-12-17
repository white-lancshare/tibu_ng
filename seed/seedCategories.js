require("dotenv").config();
require("../database/database");
const { Category } = require("../models/category");
const { Subcategory } = require("../models/subcategory");

const data = [
  {
    name: "Services",
    subcategories: [
      "Repairs & maintenance",
      "Cleaning",
      "Events & catering",
      "Tutoring",
      "Logistics",
    ],
  },
  {
    name: "Vehicles",
    subcategories: [
      "Cars",
      "Motorcycles",
      "Trucks & buses",
      "Spare parts",
      "Bicycles",
    ],
  },
  {
    name: "Home & garden",
    subcategories: [
      "Furniture",
      "Kitchen appliances",
      "Fridges & freezers",
      "Decor & lighting",
      "Garden tools",
    ],
  },
  {
    name: "Fashion",
    subcategories: [
      "Men’s clothing",
      "Women’s clothing",
      "Shoes & sandals",
      "Bags & accessories",
      "Kids’ fashion",
    ],
  },
  {
    name: "Jobs",
    subcategories: [
      "Full-time",
      "Part-time & gigs",
      "Internships",
      "Freelance",
      "Apprenticeships",
    ],
  },
  {
    name: "Swap deals",
    subcategories: [
      "Phones for laptops",
      "Appliances",
      "Fashion swaps",
      "Vehicles",
      "Open to any swap",
    ],
  },
  {
    name: "Free items",
    subcategories: [
      "Furniture",
      "Clothing",
      "Books",
      "Appliances",
      "Baby items",
    ],
  },
  {
    name: "Electronics",
    subcategories: [
      "Phones & tablets",
      "Laptops & computers",
      "TVs & audio",
      "Cameras",
      "Gaming consoles",
      "Accessories",
    ],
  },
];


const seedCategories = async () => {
  try {
    for (const item of data) {
      let category = await Category.findOne({ name: item.name });

      if (!category) {
        category = await Category.create({ name: item.name });
      }

      for (const subName of item.subcategories) {
        let sub = await Subcategory.findOne({
          name: subName,
          category: category._id,
        });

        if (sub) {
          console.log(`${subName} already exists under ${item.name}`);
        }

        if (!sub) {
          sub = await Subcategory.create({
            name: subName,
            category: category._id,
          });
        }

        await Category.updateOne(
          { _id: category._id },
          { $addToSet: { subcategories: sub._id } },
        );
      }

    }

    console.log("Seeding complete");
    process.exit(0); /* Ended with an success */
  } catch (error) {
    console.log("Seeding failed:", error.message);
    process.exit(1); /* Ended with an error */
  }
};


seedCategories();