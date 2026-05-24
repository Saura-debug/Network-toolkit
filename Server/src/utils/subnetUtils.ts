import { SubnetResult } from "../types/subnetTypes";

const ipToInt = (ip: string): number => {
  const octets = ip.split(".");
  

  if (octets.length !== 4) {
    console.log(octets.length);
    throw new Error(`Invalid IP: ${ip}`);
  }

  const nums = octets.map((o) => {
    const n = Number(o);
    if (!Number.isInteger(n) || n < 0 || n > 255) {
      throw new Error(`Invalid IP segment: ${o}`);
    }
    return n;
  });

  return (
    (nums[0]! << 24) |
    (nums[1]! << 16) |
    (nums[2]! << 8) |
    nums[3]!
  ) >>> 0;
};
const intToIp = (ipInt: number): string => {

  return [
    (ipInt >>> 24) & 255,
    (ipInt >>> 16) & 255,
    (ipInt >>> 8) & 255,
    ipInt & 255
  ].join(".");

};
const cidrToMask = (cidr: number): number => {

  return (0xffffffff << (32 - cidr)) >>> 0;

};
// ...existing code...
export const getSubnetInfo = (
  ip: string,
  cidr: number
  
): SubnetResult => {

  // validate inputs early so you get a clear error instead of "object is undefined"
  if (!ip || typeof ip !== "string") {
    throw new TypeError(`Invalid ip argument: ${String(ip)}`);
  }
  if (!Number.isInteger(cidr) || cidr < 0 || cidr > 32) {
    throw new TypeError(`Invalid cidr argument: ${String(cidr)} (must be integer 0..32)`);
  }
 
  

  const ipInt = ipToInt(ip);
 


  const subnetMask = cidrToMask(cidr);


  const networkAddress = ipInt & subnetMask;

  const broadcastAddress =
    networkAddress | (~subnetMask >>> 0);

  const firstHost = networkAddress + 1;

  const lastHost = broadcastAddress - 1;
  

  const totalHosts =
    Math.pow(2, 32 - cidr) - 2;

  return {
    subnetMask: intToIp(subnetMask),
    networkAddress: intToIp(networkAddress),
    broadcastAddress: intToIp(broadcastAddress),
    firstHost: intToIp(firstHost),
    lastHost: intToIp(lastHost),
    totalHosts
  };

};
// ...existing code...
