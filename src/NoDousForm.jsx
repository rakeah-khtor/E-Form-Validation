import { useState } from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";  

function NoDousForm() {
  const [formData, setFormData] = useState({
    employeeName: "",
    employeeId: "",
    designation: "",
    department: "",
    dateOfJoining: "",
    lastWorkingDay: "",
    employeeSignature: "",
    employeeDate: "",
    hrName: "",
    hrSignature: "",
    hrDate: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validate = () => {
    let newErrors = {};
    Object.keys(formData).forEach((key) => {
      if (!formData[key]) {
        newErrors[key] = "This field is required";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);

      setTimeout(() => {
        console.log("Form Data:", formData);
        toast.success("Form submitted successfully! "); 
        setLoading(false); 
      }, 1000);
    } else {
      toast.error("Please fill all required fields "); 
    }
  };

  return (
    <div className="p-15 w-180 mt-5 m-auto rounded-lg shadow-lg border border-zinc-200">
      <form onSubmit={handleSubmit}>
        <h1 className="text-[#365F9F] text-2xl">Nugen IT Services </h1>
        <h1 className="text-[#365F9F] text-xl mt-2">NO DUES CLEARANCE FORM</h1>

        <h5 className="text-[#365F9F] mt-4 font-bold">Employee Details: </h5>

        <div className="mt-2">
          <label>Employee Name:</label>
          <input
            type="text"
            name="employeeName"
            value={formData.employeeName}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.employeeName && (
            <span className="text-red-500 ml-2">{errors.employeeName}</span>
          )}
        </div>

        <div className="mt-2">
          <label>Employee ID:</label>
          <input
            type="number"
            name="employeeId"
            value={formData.employeeId}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.employeeId && (
            <span className="text-red-500 ml-2">{errors.employeeId}</span>
          )}
        </div>

        <div className="mt-2">
          <label>Designation:</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.designation && (
            <span className="text-red-500 ml-2">{errors.designation}</span>
          )}
        </div>

        <div className="mt-2">
          <label>Department:</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.department && (
            <span className="text-red-500 ml-2">{errors.department}</span>
          )}
        </div>

        <div className="mt-2">
          <label>Date of Joining:</label>
          <input
            type="date"
            name="dateOfJoining"
            value={formData.dateOfJoining}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.dateOfJoining && (
            <span className="text-red-500 ml-2">{errors.dateOfJoining}</span>
          )}
        </div>

        <div className="mt-2">
          <label>Last Working Day:</label>
          <input
            type="date"
            name="lastWorkingDay"
            value={formData.lastWorkingDay}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.lastWorkingDay && (
            <span className="text-red-500 ml-2">{errors.lastWorkingDay}</span>
          )}
        </div>

        <h3 className="text-[#365F9F] mt-6 font-bold">DECLARATION BY EMPLOYEE:</h3>
        <p className="mt-2">
          I hereby declare that I have returned all company assets and have no
          dues pending towards Nugen IT Services.
        </p>

        <div className="mt-4">
          <label>Employee Signature:</label>
          <input
            type="text"
            name="employeeSignature"
            value={formData.employeeSignature}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.employeeSignature && (
            <span className="text-red-500 ml-2">
              {errors.employeeSignature}
            </span>
          )}

          <label className="ml-3">Date:</label>
          <input
            type="date"
            name="employeeDate"
            value={formData.employeeDate}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.employeeDate && (
            <span className="text-red-500 ml-2">{errors.employeeDate}</span>
          )}
        </div>

        <h2 className="text-[#365F9F] mt-6 font-bold">Final Clearance Approved By HR:</h2>
        <div className="mt-2">
          <label>Name:</label>
          <input
            type="text"
            name="hrName"
            value={formData.hrName}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.hrName && (
            <span className="text-red-500 ml-2">{errors.hrName}</span>
          )}
        </div>

        <div className="mt-4">
          <label>Signature:</label>
          <input
            type="text"
            name="hrSignature"
            value={formData.hrSignature}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.hrSignature && (
            <span className="text-red-500 ml-2">{errors.hrSignature}</span>
          )}
        </div>

        <div className="mt-4">
          <label>Date:</label>
          <input
            type="date"
            name="hrDate"
            value={formData.hrDate}
            onChange={handleChange}
            className="border-b outline-none ml-1"
          />
          {errors.hrDate && (
            <span className="text-red-500 ml-2">{errors.hrDate}</span>
          )}
        </div>

        <div className="mt-6">
            <button
            type="submit"
            disabled={loading}
            className={`px-4 py-2 rounded-md text-white ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#365F9F] hover:bg-[#2c4d80]"
            }`}
          >
            {loading ? "Submit" : "Submit"}
          </button>
        </div>
      </form>
       <ToastContainer position="top-center" autoClose={2000} />
    </div>
  );
}

export default NoDousForm;
