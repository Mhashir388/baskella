import { useEffect, useState } from "../lib/react.js";

export function useHash(){const[r,s]=useState(location.hash.slice(1));useEffect(()=>{const f=()=>{s(location.hash.slice(1));scrollTo(0,0)};addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);return r}
