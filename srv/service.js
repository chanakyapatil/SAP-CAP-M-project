import cds from '@sap/cds';
import axios from "axios";
 
export default (srv) => {
  // For Student
 
  // Validation before CREATE Student
  srv.before(['CREATE', 'UPDATE'], 'Students', async (req) => {
    const data = req.data;
 
    // First Name validation
    if (!data.fname || data.fname.trim() === '') {
      return req.error(400, 'First Name is required!');
    }
 
    // Last Name validation
    if (!data.lname || data.lname.trim() === '') {
      return req.error(400, 'Last Name is required!');
    }
 
    // Email validation
    const email = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!data.email || !email.test(data.email)) {
      return req.error(400, 'Invalid Email format!');
    }
 
    // DOB validation
    if (data.DOB && new Date(data.DOB) > new Date()) {
      return req.error(400, 'Date of Birth cannot be in the future!');
    }
 
    const {Student} = cds.entities;
    const query = await cds.run(
      SELECT.from(Student).where({fname: data.fname})
    )
    if (query.length > 0) {
      return req.error(400, `Student with name ${data.fname} already exists!`);
    }
    console.log(query)
  });
 
 
  // ACTIONS FOR STUDENTS
  // READ
  srv.on('readStudent', readStudent)
 
  // CREATE
  srv.on('addStudent', async (req) => {
      const { Student } = cds.entities;
      const { fname, lname, email, DOB } = req.data;
 
      // Insert into DB
      const inserted = await INSERT.into(Student).entries({
        fname, lname, email, DOB
      });
 
      return inserted;
    });
 
  // UPDATE
  srv.on('updateStudent', async (req) => {
    const { Student } = cds.entities;
    const { ID, fname, lname, email, DOB } = req.data;
 
    const updated = await UPDATE(Student)
      .set({ fname, lname, email, DOB })
      .where({ ID });
 
    return updated;
  });                                                      
 
  // DELETE
  srv.on('deleteStudent', async (req) => {
    const data = req.data;
    const { Student } = cds.entities;
    const { ID } = data;
 
    const remove = await DELETE.from(Student).where({ ID });
 
    return remove;
  })
 
 
 
  // For Courses
  // For Validation Part
  srv.before('CREATE', 'Courses', async (req) => {
    const data = req.data;
 
    if ( !data.courseCode || data.courseCode.trim() === ' ' ) {
      return req.error(400, 'Course Code is required!!!')
    }
 
    if ( !data.courseTitle || data.courseTitle.trim() === ' ' ) {
      return req.error(400, 'course Title is required!!!')
    }
 
    if (!data.credits || isNaN(data.credits) || data.credits <= 0) {
      return req.error(400, 'Credits must be a positive number!');
    }
 
    if (data.assignment && Array.isArray(data.assignment) && data.assignment.length === 0) {
      return req.error(400, 'At least one assignment is required!');
    }
 
    const { Course } = cds.entities;
    const query = await cds.run(
      SELECT.from(Course).where({courseCode: data.courseCode})
    )
    if (query.length > 0) {
      return req.error(400, `Course with name ${data.courseCode} already exists!`);
    }
    console.log(query)
  })
 
  // ACTIONS FOR Courses
  // READ
  srv.on('readCourses', async (req) => {
    const { Course } = cds.entities;
    const where = {};
 
    if (req.data.courseCode) where.courseCode = { like: `%${req.data.courseCode}` };
    if (req.data.courseTitle) where.courseTitle = { like: `%${req.data.courseTitle}` };
    if (req.data.credits) where.credits = { like: `%${req.data.credits}` };
 
    const read = await SELECT.from(Course).where(where);
    console.log('DB RESPONSE :\n', read);
    return readStudent;
  })
 
  srv.on('addCourse', async (req) => {
    const { Course } = cds.entities;
    const { courseCode, courseTitle, credits, assignment } = req.data;
 
    const insert = await INSERT.into(Course).entries(
      { courseCode, courseTitle, credits, assignment });
    console.log(`DB RESPOSNE :\n ${insert}`);
    return insert;    
  })
 
  srv.on('updateCourse', async (req) => {
    const { Course } = cds.entities;
    const { ID, courseCode, courseTitle, credits, assignment } = req.data;
 
    const update = await UPDATE(Course).set({ courseCode, courseTitle, credits, assignment }).where({ID});
    console.log(`DB RESPOSNE :\n ${update}`);
    return update;
  })
 
  srv.on('deleteCourse', async (req) => {
    const { Course } = cds.entities;
    const { ID } = req.data;
 
    const remove = await DELETE.from(Course).where({ID});
    console.log(`DB RESPOSNE :\n ${remove}`);
    return remove;
  })


  srv.on('northWind',async (req) => {
    const {ShippersID} = req.data;
    const response = await axios.get(`https://services.odata.org/northwind/northwind.svc/Shippers(${ShippersID})?format=json`);
    return response.data
  })
 
};
 
const readStudent = async (req) => {
  const { Student } = cds.entities;
  const where = {};
 
  if (req.data.fname) where.fname = { like: `%${req.data.fname}%` };
  if (req.data.lname) where.lname = { like: `%${req.data.lname}%` };
  if (req.data.email) where.email = { like: `%${req.data.email}%` };
  if (req.data.DOB) where.DOB = req.data.DOB;
 
  const read = await SELECT.from(Student).where(where);
  console.log('DB Response:\n', read);
  return read;
};
 