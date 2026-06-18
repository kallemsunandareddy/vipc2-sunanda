import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import CategoryGrid from './CategoryGrid';

const MOCK_PRODUCTS = [
  // ── Women's (15) ──────────────────────────────────────
  { _id: 'prod_1', name: "Women's Item 1", brand: 'Premium Brand', description: "High quality women's item", price: 5529, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=1' },
  { _id: 'prod_2', name: "Women's Item 2", brand: 'Premium Brand', description: "High quality women's item", price: 3138, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=2' },
  { _id: 'prod_3', name: "Women's Item 3", brand: 'Premium Brand', description: "High quality women's item", price: 4251, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=3' },
  { _id: 'prod_4', name: "Women's Item 4", brand: 'Premium Brand', description: "High quality women's item", price: 4437, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=4' },
  { _id: 'prod_5', name: "Women's Item 5", brand: 'Premium Brand', description: "High quality women's item", price: 2986, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=5' },
  { _id: 'prod_6', name: "Women's Item 6", brand: 'Premium Brand', description: "High quality women's item", price: 2495, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=6' },
  { _id: 'prod_7', name: "Women's Item 7", brand: 'Premium Brand', description: "High quality women's item", price: 3262, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=7' },
  { _id: 'prod_8', name: "Women's Item 8", brand: 'Premium Brand', description: "High quality women's item", price: 5213, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=8' },
  { _id: 'prod_9', name: "Women's Item 9", brand: 'Premium Brand', description: "High quality women's item", price: 5166, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=9' },
  { _id: 'prod_10', name: "Women's Item 10", brand: 'Premium Brand', description: "High quality women's item", price: 2684, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=101' },
  { _id: 'prod_11', name: "Women's Item 11", brand: 'Premium Brand', description: "High quality women's item", price: 5446, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=11' },
  { _id: 'prod_12', name: "Women's Item 12", brand: 'Premium Brand', description: "High quality women's item", price: 5572, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=12' },
  { _id: 'prod_13', name: "Women's Item 13", brand: 'Premium Brand', description: "High quality women's item", price: 5944, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=13' },
  { _id: 'prod_14', name: "Women's Item 14", brand: 'Premium Brand', description: "High quality women's item", price: 5581, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=14' },
  { _id: 'prod_15', name: "Women's Item 15", brand: 'Premium Brand', description: "High quality women's item", price: 2155, category: "Women's", imageUrl: 'https://loremflickr.com/300/300/woman,fashion?lock=15' },

  // ── Men's (15) ──────────────────────────────────────
  { _id: 'prod_16', name: "Men's Item 1", brand: 'Premium Brand', description: "High quality men's item", price: 2359, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=16' },
  { _id: 'prod_17', name: "Men's Item 2", brand: 'Premium Brand', description: "High quality men's item", price: 5721, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=17' },
  { _id: 'prod_18', name: "Men's Item 3", brand: 'Premium Brand', description: "High quality men's item", price: 4332, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=18' },
  { _id: 'prod_19', name: "Men's Item 4", brand: 'Premium Brand', description: "High quality men's item", price: 4204, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=19' },
  { _id: 'prod_20', name: "Men's Item 5", brand: 'Premium Brand', description: "High quality men's item", price: 4808, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=20' },
  { _id: 'prod_21', name: "Men's Item 6", brand: 'Premium Brand', description: "High quality men's item", price: 5651, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=21' },
  { _id: 'prod_22', name: "Men's Item 7", brand: 'Premium Brand', description: "High quality men's item", price: 2425, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=22' },
  { _id: 'prod_23', name: "Men's Item 8", brand: 'Premium Brand', description: "High quality men's item", price: 2806, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=23' },
  { _id: 'prod_24', name: "Men's Item 9", brand: 'Premium Brand', description: "High quality men's item", price: 3005, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=24' },
  { _id: 'prod_25', name: "Men's Item 10", brand: 'Premium Brand', description: "High quality men's item", price: 2329, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=25' },
  { _id: 'prod_26', name: "Men's Item 11", brand: 'Premium Brand', description: "High quality men's item", price: 2069, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=26' },
  { _id: 'prod_27', name: "Men's Item 12", brand: 'Premium Brand', description: "High quality men's item", price: 3521, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=27' },
  { _id: 'prod_28', name: "Men's Item 13", brand: 'Premium Brand', description: "High quality men's item", price: 2740, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=28' },
  { _id: 'prod_29', name: "Men's Item 14", brand: 'Premium Brand', description: "High quality men's item", price: 5102, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=29' },
  { _id: 'prod_30', name: "Men's Item 15", brand: 'Premium Brand', description: "High quality men's item", price: 4174, category: "Men's", imageUrl: 'https://loremflickr.com/300/300/man,fashion?lock=30' },

  // ── Electronics (15) ──────────────────────────────────────
  { _id: 'prod_31', name: 'Electronics Item 1', brand: 'Premium Brand', description: 'High quality electronics item', price: 5661, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=31' },
  { _id: 'prod_32', name: 'Electronics Item 2', brand: 'Premium Brand', description: 'High quality electronics item', price: 4627, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=32' },
  { _id: 'prod_33', name: 'Electronics Item 3', brand: 'Premium Brand', description: 'High quality electronics item', price: 2616, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=33' },
  { _id: 'prod_34', name: 'Electronics Item 4', brand: 'Premium Brand', description: 'High quality electronics item', price: 3545, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=34' },
  { _id: 'prod_35', name: 'Electronics Item 5', brand: 'Premium Brand', description: 'High quality electronics item', price: 5918, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=35' },
  { _id: 'prod_36', name: 'Electronics Item 6', brand: 'Premium Brand', description: 'High quality electronics item', price: 4743, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=36' },
  { _id: 'prod_37', name: 'Electronics Item 7', brand: 'Premium Brand', description: 'High quality electronics item', price: 5677, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=37' },
  { _id: 'prod_38', name: 'Electronics Item 8', brand: 'Premium Brand', description: 'High quality electronics item', price: 3920, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=38' },
  { _id: 'prod_39', name: 'Electronics Item 9', brand: 'Premium Brand', description: 'High quality electronics item', price: 5021, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=39' },
  { _id: 'prod_40', name: 'Electronics Item 10', brand: 'Premium Brand', description: 'High quality electronics item', price: 5596, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=40' },
  { _id: 'prod_41', name: 'Electronics Item 11', brand: 'Premium Brand', description: 'High quality electronics item', price: 3039, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=41' },
  { _id: 'prod_42', name: 'Electronics Item 12', brand: 'Premium Brand', description: 'High quality electronics item', price: 5303, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=42' },
  { _id: 'prod_43', name: 'Electronics Item 13', brand: 'Premium Brand', description: 'High quality electronics item', price: 2956, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=43' },
  { _id: 'prod_44', name: 'Electronics Item 14', brand: 'Premium Brand', description: 'High quality electronics item', price: 4185, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=44' },
  { _id: 'prod_45', name: 'Electronics Item 15', brand: 'Premium Brand', description: 'High quality electronics item', price: 5984, category: "Electronics", imageUrl: 'https://loremflickr.com/300/300/electronics?lock=45' },

  // ── Groceries (15) ──────────────────────────────────────
  { _id: 'prod_46', name: 'Groceries Item 1', brand: 'Premium Brand', description: 'High quality groceries item', price: 2244, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=46' },
  { _id: 'prod_47', name: 'Groceries Item 2', brand: 'Premium Brand', description: 'High quality groceries item', price: 4895, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=47' },
  { _id: 'prod_48', name: 'Groceries Item 3', brand: 'Premium Brand', description: 'High quality groceries item', price: 3849, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=48' },
  { _id: 'prod_49', name: 'Groceries Item 4', brand: 'Premium Brand', description: 'High quality groceries item', price: 2441, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=49' },
  { _id: 'prod_50', name: 'Groceries Item 5', brand: 'Premium Brand', description: 'High quality groceries item', price: 5389, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=50' },
  { _id: 'prod_51', name: 'Groceries Item 6', brand: 'Premium Brand', description: 'High quality groceries item', price: 2563, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=51' },
  { _id: 'prod_52', name: 'Groceries Item 7', brand: 'Premium Brand', description: 'High quality groceries item', price: 5545, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=52' },
  { _id: 'prod_53', name: 'Groceries Item 8', brand: 'Premium Brand', description: 'High quality groceries item', price: 5751, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=53' },
  { _id: 'prod_54', name: 'Groceries Item 9', brand: 'Premium Brand', description: 'High quality groceries item', price: 4496, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=54' },
  { _id: 'prod_55', name: 'Groceries Item 10', brand: 'Premium Brand', description: 'High quality groceries item', price: 4623, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=55' },
  { _id: 'prod_56', name: 'Groceries Item 11', brand: 'Premium Brand', description: 'High quality groceries item', price: 5903, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=56' },
  { _id: 'prod_57', name: 'Groceries Item 12', brand: 'Premium Brand', description: 'High quality groceries item', price: 2342, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=57' },
  { _id: 'prod_58', name: 'Groceries Item 13', brand: 'Premium Brand', description: 'High quality groceries item', price: 4232, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=58' },
  { _id: 'prod_59', name: 'Groceries Item 14', brand: 'Premium Brand', description: 'High quality groceries item', price: 4272, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=59' },
  { _id: 'prod_60', name: 'Groceries Item 15', brand: 'Premium Brand', description: 'High quality groceries item', price: 2254, category: "Groceries", imageUrl: 'https://loremflickr.com/300/300/groceries?lock=60' },

  // ── Home Decor (15) ──────────────────────────────────────
  { _id: 'prod_61', name: 'Home Decor Item 1', brand: 'Premium Brand', description: 'High quality home decor item', price: 5254, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=61' },
  { _id: 'prod_62', name: 'Home Decor Item 2', brand: 'Premium Brand', description: 'High quality home decor item', price: 3372, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=62' },
  { _id: 'prod_63', name: 'Home Decor Item 3', brand: 'Premium Brand', description: 'High quality home decor item', price: 2054, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=63' },
  { _id: 'prod_64', name: 'Home Decor Item 4', brand: 'Premium Brand', description: 'High quality home decor item', price: 5065, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=64' },
  { _id: 'prod_65', name: 'Home Decor Item 5', brand: 'Premium Brand', description: 'High quality home decor item', price: 2459, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=65' },
  { _id: 'prod_66', name: 'Home Decor Item 6', brand: 'Premium Brand', description: 'High quality home decor item', price: 2882, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=66' },
  { _id: 'prod_67', name: 'Home Decor Item 7', brand: 'Premium Brand', description: 'High quality home decor item', price: 3627, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=67' },
  { _id: 'prod_68', name: 'Home Decor Item 8', brand: 'Premium Brand', description: 'High quality home decor item', price: 4321, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=68' },
  { _id: 'prod_69', name: 'Home Decor Item 9', brand: 'Premium Brand', description: 'High quality home decor item', price: 2580, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=69' },
  { _id: 'prod_70', name: 'Home Decor Item 10', brand: 'Premium Brand', description: 'High quality home decor item', price: 5743, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=70' },
  { _id: 'prod_71', name: 'Home Decor Item 11', brand: 'Premium Brand', description: 'High quality home decor item', price: 5412, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=71' },
  { _id: 'prod_72', name: 'Home Decor Item 12', brand: 'Premium Brand', description: 'High quality home decor item', price: 3654, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=72' },
  { _id: 'prod_73', name: 'Home Decor Item 13', brand: 'Premium Brand', description: 'High quality home decor item', price: 4221, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=73' },
  { _id: 'prod_74', name: 'Home Decor Item 14', brand: 'Premium Brand', description: 'High quality home decor item', price: 2591, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=74' },
  { _id: 'prod_75', name: 'Home Decor Item 15', brand: 'Premium Brand', description: 'High quality home decor item', price: 3796, category: "Home Decor", imageUrl: 'https://loremflickr.com/300/300/furniture?lock=75' },

  // ── Sports (15) ──────────────────────────────────────
  { _id: 'prod_76', name: 'Sports Item 1', brand: 'Premium Brand', description: 'High quality sports item', price: 2953, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=76' },
  { _id: 'prod_77', name: 'Sports Item 2', brand: 'Premium Brand', description: 'High quality sports item', price: 4946, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=77' },
  { _id: 'prod_78', name: 'Sports Item 3', brand: 'Premium Brand', description: 'High quality sports item', price: 4628, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=78' },
  { _id: 'prod_79', name: 'Sports Item 4', brand: 'Premium Brand', description: 'High quality sports item', price: 2505, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=79' },
  { _id: 'prod_80', name: 'Sports Item 5', brand: 'Premium Brand', description: 'High quality sports item', price: 4136, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=80' },
  { _id: 'prod_81', name: 'Sports Item 6', brand: 'Premium Brand', description: 'High quality sports item', price: 3742, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=81' },
  { _id: 'prod_82', name: 'Sports Item 7', brand: 'Premium Brand', description: 'High quality sports item', price: 3637, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=82' },
  { _id: 'prod_83', name: 'Sports Item 8', brand: 'Premium Brand', description: 'High quality sports item', price: 4293, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=83' },
  { _id: 'prod_84', name: 'Sports Item 9', brand: 'Premium Brand', description: 'High quality sports item', price: 5635, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=84' },
  { _id: 'prod_85', name: 'Sports Item 10', brand: 'Premium Brand', description: 'High quality sports item', price: 4598, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=85' },
  { _id: 'prod_86', name: 'Sports Item 11', brand: 'Premium Brand', description: 'High quality sports item', price: 4495, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=86' },
  { _id: 'prod_87', name: 'Sports Item 12', brand: 'Premium Brand', description: 'High quality sports item', price: 3669, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=87' },
  { _id: 'prod_88', name: 'Sports Item 13', brand: 'Premium Brand', description: 'High quality sports item', price: 4583, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=88' },
  { _id: 'prod_89', name: 'Sports Item 14', brand: 'Premium Brand', description: 'High quality sports item', price: 3972, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=89' },
  { _id: 'prod_90', name: 'Sports Item 15', brand: 'Premium Brand', description: 'High quality sports item', price: 2672, category: "Sports", imageUrl: 'https://loremflickr.com/300/300/sports?lock=90' },

  // ── Footwear (15) ──────────────────────────────────────
  { _id: 'prod_91', name: 'Footwear Item 1', brand: 'Premium Brand', description: 'High quality footwear item', price: 3578, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=91' },
  { _id: 'prod_92', name: 'Footwear Item 2', brand: 'Premium Brand', description: 'High quality footwear item', price: 5915, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=92' },
  { _id: 'prod_93', name: 'Footwear Item 3', brand: 'Premium Brand', description: 'High quality footwear item', price: 5573, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=93' },
  { _id: 'prod_94', name: 'Footwear Item 4', brand: 'Premium Brand', description: 'High quality footwear item', price: 2906, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=94' },
  { _id: 'prod_95', name: 'Footwear Item 5', brand: 'Premium Brand', description: 'High quality footwear item', price: 3160, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=95' },
  { _id: 'prod_96', name: 'Footwear Item 6', brand: 'Premium Brand', description: 'High quality footwear item', price: 3709, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=96' },
  { _id: 'prod_97', name: 'Footwear Item 7', brand: 'Premium Brand', description: 'High quality footwear item', price: 3247, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=97' },
  { _id: 'prod_98', name: 'Footwear Item 8', brand: 'Premium Brand', description: 'High quality footwear item', price: 3891, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=98' },
  { _id: 'prod_99', name: 'Footwear Item 9', brand: 'Premium Brand', description: 'High quality footwear item', price: 2676, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=99' },
  { _id: 'prod_100', name: 'Footwear Item 10', brand: 'Premium Brand', description: 'High quality footwear item', price: 4429, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=100' },
  { _id: 'prod_101', name: 'Footwear Item 11', brand: 'Premium Brand', description: 'High quality footwear item', price: 3530, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=101' },
  { _id: 'prod_102', name: 'Footwear Item 12', brand: 'Premium Brand', description: 'High quality footwear item', price: 5580, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=102' },
  { _id: 'prod_103', name: 'Footwear Item 13', brand: 'Premium Brand', description: 'High quality footwear item', price: 5536, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=103' },
  { _id: 'prod_104', name: 'Footwear Item 14', brand: 'Premium Brand', description: 'High quality footwear item', price: 5718, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=104' },
  { _id: 'prod_105', name: 'Footwear Item 15', brand: 'Premium Brand', description: 'High quality footwear item', price: 4635, category: "Footwear", imageUrl: 'https://loremflickr.com/300/300/shoes?lock=105' },

  // ── Kids (15) ──────────────────────────────────────
  { _id: 'prod_106', name: 'Kids Item 1', brand: 'Premium Brand', description: 'High quality kids item', price: 2724, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=106' },
  { _id: 'prod_107', name: 'Kids Item 2', brand: 'Premium Brand', description: 'High quality kids item', price: 2113, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=107' },
  { _id: 'prod_108', name: 'Kids Item 3', brand: 'Premium Brand', description: 'High quality kids item', price: 3975, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=108' },
  { _id: 'prod_109', name: 'Kids Item 4', brand: 'Premium Brand', description: 'High quality kids item', price: 4947, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=109' },
  { _id: 'prod_110', name: 'Kids Item 5', brand: 'Premium Brand', description: 'High quality kids item', price: 4191, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=110' },
  { _id: 'prod_111', name: 'Kids Item 6', brand: 'Premium Brand', description: 'High quality kids item', price: 4620, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=111' },
  { _id: 'prod_112', name: 'Kids Item 7', brand: 'Premium Brand', description: 'High quality kids item', price: 2679, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=112' },
  { _id: 'prod_113', name: 'Kids Item 8', brand: 'Premium Brand', description: 'High quality kids item', price: 5750, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=113' },
  { _id: 'prod_114', name: 'Kids Item 9', brand: 'Premium Brand', description: 'High quality kids item', price: 5741, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=114' },
  { _id: 'prod_115', name: 'Kids Item 10', brand: 'Premium Brand', description: 'High quality kids item', price: 5039, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=115' },
  { _id: 'prod_116', name: 'Kids Item 11', brand: 'Premium Brand', description: 'High quality kids item', price: 4950, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=116' },
  { _id: 'prod_117', name: 'Kids Item 12', brand: 'Premium Brand', description: 'High quality kids item', price: 4140, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=117' },
  { _id: 'prod_118', name: 'Kids Item 13', brand: 'Premium Brand', description: 'High quality kids item', price: 4503, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=118' },
  { _id: 'prod_119', name: 'Kids Item 14', brand: 'Premium Brand', description: 'High quality kids item', price: 4591, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=119' },
  { _id: 'prod_120', name: 'Kids Item 15', brand: 'Premium Brand', description: 'High quality kids item', price: 4924, category: "Kids", imageUrl: 'https://loremflickr.com/300/300/toys?lock=120' },

];

const CATEGORIES = ["All", "Women's", "Men's", "Electronics", "Groceries", "Home Decor", "Sports", "Footwear", "Kids"];

const filterOptions = {
  'GENDER': ['Men', 'Women', 'Boys', 'Girls'],
  'BRAND': ['Nike', "Levi's", 'Sony', 'Samsung', 'Apple', 'Adidas', 'PUMA', 'H&M', 'Zara'],
  'COLOR': ['Black', 'Blue', 'White', 'Red', 'Green'],
  'FABRIC': ['Cotton', 'Polyester', 'Denim', 'Silk', 'Fleece'],
  'TYPE': ['Casual', 'Formal', 'Sports', 'Party', 'Ethnic'],
  'FIT': ['Regular', 'Slim', 'Loose', 'Oversized'],
  'PATTERN': ['Solid', 'Striped', 'Checked', 'Printed', 'Floral'],
  'OCCASION': ['Casual', 'Formal', 'Wedding', 'Sports', 'Party'],
  'SIZE': ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  'COLLAR': ['Polo', 'Round Neck', 'V-Neck', 'Hooded'],
  'PRICE': ['Under ₹500', '₹500 – ₹2000', '₹2000 – ₹10,000', 'Over ₹10,000']
};

const BRAND_MAP = {
  "w1":"Zara","w2":"W","w3":"Levi's","w4":"Global Desi","w5":"H&M","w6":"Biba","w7":"Nike","w8":"Mango","w9":"Forever 21","w10":"Libas",
  "m1":"Peter England","m2":"Marks & Spencer","m3":"Levi's","m4":"PUMA","m5":"Nike","m6":"Adidas","m7":"Manyavar","m8":"Roadster","m9":"SNITCH","m10":"H&M",
};

const ProductList = ({ setCurrentPage }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedFilter, setExpandedFilter] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({});
  const [sortOption, setSortOption] = useState('Popularity');
  const { addToCart } = useCart();
  // Add a rating property (1‑5 stars) to each mock product
  const PRODUCTS = MOCK_PRODUCTS.map(p => ({ ...p, rating: Math.floor(Math.random() * 5) + 1 }));

  const toggleFilter = (f) => setExpandedFilter(expandedFilter === f ? '' : f);

  let filtered = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  // Apply selected filters (e.g., SIZE)
  filtered = filtered.filter(p => {
    for (const filterName in selectedFilters) {
      if (!selectedFilters[filterName] || selectedFilters[filterName].size === 0) continue;
      const selectedSet = selectedFilters[filterName];
      if (filterName === 'SIZE') {
        const sizeOptions = ['XS', 'S', 'M', 'L', 'XL'];
        const prodSize = sizeOptions[parseInt(p._id.replace(/\D/g, '') || '0') % sizeOptions.length];
        if (!selectedSet.has(prodSize)) return false;
      } else {
        // For other filters, you can extend logic as needed. Currently they are not tied to product data.
        // Skip filtering for unknown attributes.
      }
    }
    return true;
  });

  let sortedProducts = [...filtered];
  if (sortOption === 'LowToHigh') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'HighToLow') {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'Newest') {
    sortedProducts.sort((a, b) => {
      const ida = parseInt(a._id.replace(/\D/g, '') || '0');
      const idb = parseInt(b._id.replace(/\D/g, '') || '0');
      return idb - ida;
    });
  }

  const handleBuyNow = (product) => {
    addToCart(product);
    setCurrentPage('cart');
  };

  const discountPct = (id) => {
    const pcts = [10, 15, 20, 25, 30, 35, 40, 45, 50];
    const idx = parseInt(id.replace(/\D/g, '') || '0') % pcts.length;
    return pcts[idx];
  };

  const handleFilterChange = (filterName, option) => {
    setSelectedFilters(prev => {
      const newSet = new Set(prev[filterName] || []);
      if (newSet.has(option)) {
        newSet.delete(option);
      } else {
        newSet.add(option);
      }
      return { ...prev, [filterName]: newSet };
    });
  };

  return (
    <>
      <CategoryGrid onCategoryClick={setSelectedCategory} setCurrentPage={setCurrentPage} />
      <div className="main-layout" style={{ maxWidth: '1600px' }}>
        {/* Sidebar */}
      <aside className="filters-sidebar-fk">
        <div className="filter-header-fk">Filters & Sort</div>



        {/* Sort Options placed here instead of Categories */}
        <div className="filter-section-fk" style={{ marginBottom: '1.5rem' }}>
          <h5 style={{ fontSize: '0.9rem', color: '#878787', fontWeight: 600, letterSpacing: '0.5px' }}>SORT BY</h5>
          <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li
              className={sortOption === 'Popularity' ? 'active-filter' : ''}
              onClick={() => setSortOption('Popularity')}
              style={{ padding: '4px 0', cursor: 'pointer', color: sortOption === 'Popularity' ? '#2874f0' : '#212121', fontWeight: sortOption === 'Popularity' ? 600 : 400 }}
            >
              Popularity
            </li>
            <li
              className={sortOption === 'LowToHigh' ? 'active-filter' : ''}
              onClick={() => setSortOption('LowToHigh')}
              style={{ padding: '4px 0', cursor: 'pointer', color: sortOption === 'LowToHigh' ? '#2874f0' : '#212121', fontWeight: sortOption === 'LowToHigh' ? 600 : 400 }}
            >
              Price — Low to High
            </li>
            <li
              className={sortOption === 'HighToLow' ? 'active-filter' : ''}
              onClick={() => setSortOption('HighToLow')}
              style={{ padding: '4px 0', cursor: 'pointer', color: sortOption === 'HighToLow' ? '#2874f0' : '#212121', fontWeight: sortOption === 'HighToLow' ? 600 : 400 }}
            >
              Price — High to Low
            </li>
            <li
              className={sortOption === 'Newest' ? 'active-filter' : ''}
              onClick={() => setSortOption('Newest')}
              style={{ padding: '4px 0', cursor: 'pointer', color: sortOption === 'Newest' ? '#2874f0' : '#212121', fontWeight: sortOption === 'Newest' ? 600 : 400 }}
            >
              Newest First
            </li>
          </ul>
        </div>

        {/* Accordion filters */}
        {Object.keys(filterOptions).map(acc => (
          <div key={acc} className="filter-accordion-container">
            <div className="filter-accordion" onClick={() => toggleFilter(acc)}>
              <span>{acc}</span>
              <span className="chevron">{expandedFilter === acc ? '▲' : '▼'}</span>
            </div>
            {expandedFilter === acc && (
              <div className="filter-options-content" style={{ padding: '0 15px 15px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {filterOptions[acc].map(opt => (
                  <label key={opt} style={{ fontSize: '0.9rem', color: '#212121', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={selectedFilters[acc] ? selectedFilters[acc].has(opt) : false}
                      onChange={() => handleFilterChange(acc, opt)}
                    /> {opt}
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </aside>

      {/* Product Grid */}
      <section className="product-grid-container-fk">
        <div className="grid-header-fk" style={{ flexDirection: 'column', alignItems: 'flex-start', padding: '16px' }}>
          <div className="breadcrumbs" style={{ width: '100%' }}>
            {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            <span style={{color: '#878787', fontSize: '0.9rem', marginLeft: '8px'}}> 
              (Showing 1 – {filtered.length} of {filtered.length} products)
            </span>
          </div>
        </div>

        <div className="product-grid-fk">
          {sortedProducts.map(product => {
            const disc = discountPct(product._id);
            const origPrice = Math.round(product.price / (1 - disc / 100));

            return (
              <div key={product._id} className="product-card-fk">
                <div className="heart-icon-fk">♥</div>
                <div className="product-img-wrapper-fk">
                  <img src={product.imageUrl} alt={product.name} />
                </div>

                <div className="product-info-fk">
                  <div className="brand-fk">{product.brand}</div>
                  <div className="title-fk" title={product.name}>{product.name}</div>

                  <div className="price-row-fk">
                    <span className="current-price-fk">₹{product.price.toLocaleString('en-IN')}</span>
                    <span className="original-price-fk">₹{origPrice.toLocaleString('en-IN')}</span>
                    <span className="discount-fk">{disc}% off</span>
                  </div>

                  <div className="deal-row-fk">
                    {disc >= 40
                      ? <span className="hot-deal-fk">🔥 Hot Deal</span>
                      : <span className="buy-2-fk">Buy 2, save extra 5%</span>}
                  </div>

                  <div style={{ fontSize: '0.78rem', color: '#878787', marginTop: '4px' }}>{product.description}</div>
                  <div className="rating-fk" style={{ marginTop: '4px' }}>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} style={{ color: i < product.rating ? '#ffb400' : '#ccc' }}>★</span>
                    ))}
                  </div>
                </div>

                <div className="bottom-actions-fk">
                  <button
                    className="btn-cart-fk"
                    onClick={() => { addToCart(product); alert('Item added to cart! 🛒'); }}
                  >
                    Add to Cart
                  </button>
                  <button className="btn-buy-fk" onClick={() => handleBuyNow(product)}>
                    Buy Now
                  </button>
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && <div style={{ padding: '2rem' }}>No products found.</div>}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem 0' }}>
          <button
            style={{ padding: '10px 40px', background: '#fff', border: '1px solid #c2c2c2', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
            onClick={() => setCurrentPage('home')}
          >
            ← Back to Home
          </button>
        </div>
      </section>
    </div>
    </>
  );
};

export default ProductList;
