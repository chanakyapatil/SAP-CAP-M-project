using {cuid} from '@sap/cds/common';

//Student & Teacher Entity
entity Student : cuid {
    fname : String(25);
    lname : String(25);
    email : String(100) @assert.format : '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$';
    rollno : Integer;
    DOB : Date;
    teacher: Association to Teacher;
}

entity Teacher : cuid {
    teacher_fname : String(25);
    teacher_lname : String(25);
    subject : String(25);
    DOB : Date;
}