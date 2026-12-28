import React,{useContext} from "react";
import { Link } from "react-router-dom";
import { Context } from "../../main";
export default function HeroSection(){
  const {user}=useContext(Context);
  const hiring=user.role==="Employer";
  return <div className="heroSection"><div className="container">
    <div className="title">
      <h1>{hiring?"Build your team with TalentHive":"Find your next role"}</h1>
      <p>{hiring?"Post an opening and review applications in one place.":"Explore open positions, apply with your résumé and keep track of your applications."}</p>
      <Link style={{background:"#255446",padding:"14px 22px",color:"white",borderRadius:8,width:"fit-content",textDecoration:"none"}} to={hiring?"/job/post":"/job/getall"}>{hiring?"Post a job":"Browse jobs"} →</Link>
    </div><div className="image"><img src="/heroS.jpg" alt=""/></div>
  </div></div>;
}