import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
const OtpValidation = () => {
  let initialstateOtp={
    box1:"",
    box2:"",
    box3:"",
    box4:"",
  }
  const [otpValidate, setotpValidate] = useState(initialstateOtp);
  let{box1,box2,box3,box4}=otpValidate;

let box1Ref=useRef();
let box2Ref=useRef();
let box3Ref=useRef();
let box4Ref=useRef();

  let handleOtpchnage=(e,inpRef)=>{
    let value=e.target.value;
    let name=e.target.name;
     if("0123456789".includes(value)){
       setotpValidate({...otpValidate,[name]:value})
       if(value.length=="1"){
        inpRef.current.focus();
       }
    }  }

  let handlesubmit=(e)=>{
    e.preventDefault();
    console.log("otp",otpValidate)
    toast.success("otp submitted")
  }

  let handleBackspace=(e,prevref)=>{
if(e.key=="Backspace" && e.target.value ==""){
  prevref.current.focus();
}
  }
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] flex justify-center items-center">
      <article className="h-[400px] w-[380px] bg-white p-[20px] flex flex-col justify-evenly rounded-lg shadow-2xl">
        <header>
          <h1 className="text-2xl font-semibold text-center mb-2">OTP Validation</h1>
          <p>
            We have sucessfully sent <span className="font-bold">OTP </span>to{" "}
            {""} <span>email</span>
          </p>
        </header>
        <main>
          <form action="" className="flex flex-col gap-5" onSubmit={handlesubmit}>
            <label htmlFor="">Enter code here</label>
            <div className="flex gap-2 justify-evenly">
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={(e)=>{handleOtpchnage(e,box2Ref)}}
                name="box1"
                value={box1}
                ref={box1Ref}
                onKeyDown={(e)=>{handleBackspace(e,box4Ref)}}
              />
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
               onChange={(e)=>{handleOtpchnage(e,box3Ref)}}
                 name="box2"
                value={box2}
                ref={box2Ref}
                onKeyDown={(e)=>{handleBackspace(e,box1Ref)}}
              />
              <input
                 type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={(e)=>{handleOtpchnage(e,box4Ref)}}
                 name="box3"
                value={box3}
                ref={box3Ref}
                onKeyDown={(e)=>{handleBackspace(e,box2Ref)}}
              />
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={handleOtpchnage}
                 name="box4"
                value={box4}
                ref={box4Ref}
                onKeyDown={(e)=>{handleBackspace(e,box3Ref)}}
              />
            </div>
            <div>
              <button className="btn w-[100%] text-[white] py-[7px] rounded-md cursor-pointer mt-[15px] hover:bg-[#2626fc] ">
                Validate
              </button>
            </div>
          </form>
        </main>
        <footer>
          <p>Didn't Received OTP</p>
          <span>Resend otp in 00:00</span>
        </footer>
      </article>
    </section>
  );
};
export default OtpValidation;
