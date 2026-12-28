const router=require('express').Router();
const Testimonial=require('../models/Testimonial');
const auth=require('../middleware/authMiddleware'),admin=require('../middleware/adminMiddleware'),v=require('../lib/validation');
router.get('/',async(req,res)=>res.json(await Testimonial.find({approved:{$ne:false}}).select('-approved -updatedAt -__v').sort({createdAt:-1}).limit(100).lean()));
router.get('/all',auth,admin,async(req,res)=>res.json(await Testimonial.find().sort({createdAt:-1}).limit(500).lean()));
router.post('/',async(req,res)=>{
 const data={approved:false};for(const [key,max] of Object.entries({name:160,country:80,reviewTitle:160,review:3000,roomType:120,stayDuration:80})) data[key]=v.text(req.body[key],key,max);
 data.rating=v.number(req.body.rating,'Rating',1,5,true);
 await Testimonial.create(data);
 res.status(201).json({success:true,message:'Thank you. Your review will appear once the hotel has checked it.'});
});
router.patch('/:id',auth,admin,async(req,res)=>{
 if(typeof req.body.approved!=='boolean') v.fail('approved must be a boolean');
 const review=await Testimonial.findByIdAndUpdate(v.id(req.params.id),{$set:{approved:req.body.approved}},{returnDocument:"after"});
 if(!review) v.fail('Review not found',404);res.json(review);
});
router.delete('/:id',auth,admin,async(req,res)=>{if(!await Testimonial.findByIdAndDelete(v.id(req.params.id))) v.fail('Review not found',404);res.json({success:true});});
module.exports=router;
