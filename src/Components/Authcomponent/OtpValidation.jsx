import React, { useContext, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { AuthCOntextApi } from "../../Context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const OtpValidation = () => {
  const [timer, setTimer] = useState(60);
  let navigate = useNavigate();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  let {
    generatedOtp,
    setgeneratedOtp,
    UserOtp,
    setUserOtp,
    preregisteruserData,
    setpreregisteruserData,
    whichvalidation,
    setwhichvalidation,
    resetemail, 
    setresetemail
  } = useContext(AuthCOntextApi);

  let initialstateOtp = {
    box1: "",
    box2: "",
    box3: "",
    box4: "",
  };

   useEffect(() => {
    toast.success("Enter Otp");
    console.log(generatedOtp);
  }, []);

  const [otpValidate, setotpValidate] = useState(initialstateOtp);
  let { box1, box2, box3, box4 } = otpValidate;

  let box1Ref = useRef();
  let box2Ref = useRef();
  let box3Ref = useRef();

  let box4Ref = useRef();

  useEffect(() => {
    toast.success("Enter Otp");
    console.log(generatedOtp);
  }, []);

  let handleOtpchnage = (e, inpRef) => {
    let value = e.target.value;
    let name = e.target.name;
    if ("0123456789".includes(value)) {
      setotpValidate({ ...otpValidate, [name]: value });
      if (value.length == "1") {
        inpRef.current.focus();
      }
    }
  };

  let handlesubmit = async (e) => {
    e.preventDefault();
    let userfinalotp = `${otpValidate.box1}${otpValidate.box2}${otpValidate.box3}${otpValidate.box4}`;
    if (userfinalotp.length !== 4) {
      toast.error("Please enter the complete 4-digit OTP.");
      return;
    }

    if (whichvalidation == "reset_password_validation") {
      console.log("Submitted in otp validation ", resetemail);

      if (userfinalotp == generatedOtp) {
        toast.success("ready to reset the password");
        navigate("/new_password");
      } else {
        toast.error("Enter valid otp");
      }

      // ? ending of resert otp
    } else if (whichvalidation == "registerValidation") {
      // ? try for register
      try {
        if (userfinalotp == generatedOtp) {
          let resp = await axios.post(
            "http://localhost:5000/users",
            preregisteruserData
          );

          toast.success("Registration done successfully");
          toast.success(`Welcome ${preregisteruserData?.username}`);
          navigate("/login");
        } else {
          toast.error("Otp not matching please enter correct otp");
        }
      } catch (err) {
        toast.error(`${err?.message}`);
      }
    }

    let handleBackspace = (e, prevref) => {
      if (e.key == "Backspace" && e.target.value == "" &&prevref) {
        prevref.current.focus();
      }
    };
  };
  return (
    <section className="h-[calc(100vh-70px)] w-[100%] flex justify-center items-center">
      <article className="h-[400px] w-[380px] bg-white p-[20px] flex flex-col justify-evenly rounded-lg shadow-2xl">
        <header>
          <h1 className="text-2xl font-semibold text-center mb-2">
            OTP Validation
          </h1>
          <p>
            We have sucessfully sent <span className="font-bold">OTP </span>to{" "}
            <span>email</span>
          </p>
        </header>
        <main>
          <form
            action=""
            className="flex flex-col gap-5"
            onSubmit={handlesubmit}
          >
            <label htmlFor="">Enter code here</label>
            <div className="flex gap-2 justify-evenly">
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={(e) => {
                  handleOtpchnage(e, box2Ref);
                }}
                name="box1"
                value={box1}
                ref={box1Ref}
                // onKeyDown={(e)=>{handleBackspace(e,box4Ref)}}
                onKeyDown={(e) => {
                  handleBackspace(e, box1Ref);
                }}
              />
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={(e) => {
                  handleOtpchnage(e, box3Ref);
                }}
                name="box2"
                value={box2}
                ref={box2Ref}
                onKeyDown={(e) => {
                  handleBackspace(e, box1Ref);
                }}
              />
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={(e) => {
                  handleOtpchnage(e, box4Ref);
                }}
                name="box3"
                value={box3}
                ref={box3Ref}
                onKeyDown={(e) => {
                  handleBackspace(e, box2Ref);
                }}
              />
              <input
                type="tel"
                maxLength={1}
                className="h-[70px] w-[70px] rounded-lg border text-center text-5xl caret-transparent outline-none"
                onChange={handleOtpchnage}
                name="box4"
                value={box4}
                ref={box4Ref}
                onKeyDown={(e) => {
                  handleBackspace(e, box3Ref);
                }}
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
          <span>Resend otp in {timer} </span>
        </footer>
      </article>
    </section>
  );
};
export default OtpValidation;
