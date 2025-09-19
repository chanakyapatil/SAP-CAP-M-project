using {Student, Teacher} from '../db/model.cds';

service reg {

    entity student as projection on Student;
    entity teacher as projection on Teacher;

    function northWind(
        ShippersID : Integer
    )returns String; 
}
