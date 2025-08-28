import { v5 as uuidv5 } from 'uuid';

const NAMESPACE = '6ba7b810-9dad-11d1-80b4-00c04fd430c8'; // Standard namespace UUID

export const  generateServiceUUID = async (teacherName, className, subject)=> {
  const input = `${teacherName}_${className}_${subject}`;
  console.log(uuidv5(input, NAMESPACE));
  
  return  uuidv5(input, NAMESPACE);
}

