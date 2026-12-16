import Student from "../models/student.js";

export function createAllStudent(req,res){
   if (isAdmin(req)){
      //if is admin, then create student
      const student = new Student(req.body)

      //save to db
      student.save().then(()=>{
            res.json({message : "students saved successfully"} )
         }
      )
   }else {
         res.status(401).json({ message : "You need to  login as an able to create a student"})
   }
   
  
}


export async function getAllStudent(req,res){

   try{
    const students = await Student.find();

    console.log("Students from database:");
    console.log(Student);

    res.json(students);

   } catch(error){

      console.log("Error fetching students :",error);

      return res.json( { message : "Internal server error"}
      )
   }
}