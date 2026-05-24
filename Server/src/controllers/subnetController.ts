import { Request, Response } from "express";
import { getSubnetInfo } from "../utils/subnetUtils";


export const calculateSubnet = (
  req: Request,
  res: Response
) => {
 

  try {
   

    const { ip, cidr } = req.body;
   
   
   
    
   
     const subnetdata =  getSubnetInfo(ip,cidr);
    
     
     

    res.json(
        subnetdata

    
    );

  } catch (error) {
    console.log("getting error in here")

    res.status(400).json({
      error: "Something went wrong"
    });

  }

};