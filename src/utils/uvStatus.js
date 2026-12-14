export function uvStatus(value) {
    if(value >=0 && value <=2)  return "Low";
    else if(value >2 && value <=5)  return "Good";
    else if(value >5 && value <=7)    return "High";
    else if(value >7 && value <=10)  return "Very High";
    else if(value >10) return "Extreme";
}