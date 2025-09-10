import { useState } from "react";
import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ExitInterview() {
  const [formData, setFormData] = useState({
    employeName: "",
    employeeID: "",
    Department: "",
    Position: "",
    DateofJoining: "",
    LastWorkingDay: "",
    ReportingManager: "",
    PrimaryReason: "",
    WorkCultureRating: "",
    ManagementSupport: "",
    TeamCollaboration: "",
    Careergrowthopportunities: "",
    TrainingDevelopment: "",
    Comment: "",
    Comments: "",
    Commentss: "",
    RetainYou: "",
    WorkCulture: "",
    Management: "",
    PoliciesBenefits: "",
    Whynot: "",
    feedbackOrSuggestions: "",
    EmployeeSignature: "",
    Date: "",
    HRRepresentativeSignature: "",
  });

  const [errors, setErrors] = useState({});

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

  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   if (validate()) {
  //     console.log("Form Data:", formData);
  //     alert("Form submitted successfully!");
  //   }
  // };

   const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Form Data:", formData);
      toast.success(" Form submitted successfully!");
    } else {
      toast.error(" Please fill all required fields!");
    }
  };

  return (
    <div className="p-15 w-180 mt-5 m-auto rounded-lg shadow-lg border border-zinc-200">
      <form onSubmit={handleSubmit}>
        <h1 className="text-[#365F9F] text-2xl">
          Nugen IT Services - Exit Interview Form{" "}
        </h1>

        <h5 className="text-[#365F9F] mt-2 font-bold">Employee Details: </h5>
        <div className="mt-2">
          <label>Name:</label>
          <input
            type="text"
            className="border-b outline-hidden ml-1"
            name="employeName"
            value={formData.employeName}
            onChange={handleChange}
          />
          {errors.employeName && (
            <span className="text-red-500 ml-2">{errors.employeName}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Employee ID:</label>
          <input
            type="number"
            className="border-b outline-hidden ml-1"
            name="employeeID"
            value={formData.employeeID}
            onChange={handleChange}
          />
          {errors.employeeID && (
            <span className="text-red-500 ml-2">{errors.employeeID}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Department:</label>
          <input
            type="text"
            className="border-b outline-hidden ml-1"
            name="Department"
            value={formData.Department}
            onChange={handleChange}
          />
          {errors.Department && (
            <span className="text-red-500 ml-2">{errors.Department}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Position:</label>
          <input
            type="text"
            className="border-b outline-hidden ml-1"
            name="Position"
            value={formData.Position}
            onChange={handleChange}
          />
          {errors.Position && (
            <span className="text-red-500 ml-2">{errors.Position}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Date of Joining:</label>
          <input
            type="date"
            className="border-b outline-hidden ml-1"
            name="DateofJoining"
            value={formData.DateofJoining}
            onChange={handleChange}
          />
          {errors.DateofJoining && (
            <span className="text-red-500 ml-2">{errors.DateofJoining}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Last Working Day: </label>
          <input
            type="date"
            className="border-b outline-hidden ml-1"
            name="LastWorkingDay"
            value={formData.LastWorkingDay}
            onChange={handleChange}
          />
          {errors.LastWorkingDay && (
            <span className="text-red-500 ml-2">{errors.LastWorkingDay}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Reporting Manager: </label>
          <input
            type="text"
            className="border-b outline-hidden ml-1"
            name="ReportingManager"
            value={formData.ReportingManager}
            onChange={handleChange}
          />
          {errors.ReportingManager && (
            <span className="text-red-500 ml-2">{errors.ReportingManager}</span>
          )}
        </div>

        <div className="text-[#365F9F] mt-4 font-bold">Reason for Leaving</div>
        <div className="mt-4">
          <p>
            What prompted you to look for another job? (Select all that apply)
          </p>
        </div>
        <div className="mt-2">
          <input
            type="radio"
            name="job"
            
          />
          <label> Better compensation</label>
        </div>
        <div className="mt-2">
          <input
            type="radio"
            name="job"
           
          />
          <label> Career growth opportunities</label>
        </div>
        <div className="mt-2">
          <input
            type="radio"
            name="job"
          />
          <label> Work-life balancex</label>
        </div>
        <div className="mt-2">
          <input
            type="radio"
            name="job"
          />
          <label> Management issues</label>
        </div>
        <div className="mt-2">
          <input
            type="radio"
            name="job"
          />
          <label> Relocation / Personal reasons</label>
        </div>
        <div className="mt-2">
          <input
            type="radio"
           name="job"
          />
          <label> Other</label>
        </div>
        <div className="mt-2">
          <label>Primary reason for leaving:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="PrimaryReason"
            value={formData.PrimaryReason}
            onChange={handleChange}
          />
          {errors.PrimaryReason && (
            <span className="text-red-500 ml-2">{errors.PrimaryReason}</span>
          )}
        </div>

        <div className="mt-4">
          <h1 className="text-[#365F9F] font-bold">
            Work Environment & Culture
          </h1>
        </div>
        <div className="mt-2">
          <label>
            How would you rate your overall work experience here? (1–Poor to
            5–Excellent):
          </label>
          <input type="text" className="outline-hidden bordder-b" />
        </div>
        <div className="mt-2">How satisfied were you with:</div>
        <div className="mt-2">
          <label>Work culture (1-5):</label>
          <input
            type="number"
            className="outline-hidden border-b"
            name="WorkCultureRating"
            value={formData.WorkCultureRating}
            onChange={handleChange}
          />
          {errors.WorkCultureRating && (
            <span className="text-red-500 ml-2">{errors.WorkCultureRating}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Management support (1-5):</label>
          <input
            type="number"
            className="outline-hidden border-b"
            name="ManagementSupport"
            value={formData.ManagementSupport}
            onChange={handleChange}
          />
          {errors.ManagementSupport && (
            <span className="text-red-500 ml-2">
              {errors.ManagementSupport}
            </span>
          )}
        </div>
        <div className="mt-2">
          <label>Team collaboration (1-5):</label>
          <input
            type="number"
            className="outline-hidden border-b"
            name="TeamCollaboration"
            value={formData.TeamCollaboration}
            onChange={handleChange}
          />
          {errors.TeamCollaboration && (
            <span className="text-red-500 ml-2">
              {errors.TeamCollaboration}
            </span>
          )}
        </div>
        <div className="mt-2">
          <label>Career growth opportunities (1-5):</label>
          <input
            type="number"
            className="outline-hidden border-b"
            name="Careergrowthopportunities"
            value={formData.Careergrowthopportunities}
            onChange={handleChange}
          />
          {errors.Careergrowthopportunities && (
            <span className="text-red-500 ml-2">
              {errors.Careergrowthopportunities}
            </span>
          )}
        </div>
        <div className="mt-2">
          <label>Training & development (1-5):</label>
          <input
            type="number"
            className="outline-hidden border-b"
            name="TrainingDevelopment"
            value={formData.TrainingDevelopment}
            onChange={handleChange}
          />
          {errors.TrainingDevelopment && (
            <span className="text-red-500 ml-2">
              {errors.TrainingDevelopment}
            </span>
          )}
        </div>
        <div className="mt-4">
          <h1 className="text-[#365F9F] font-bold">
            Job Role & Responsibilities
          </h1>
        </div>
        <div className="mt-2">
          <label>
            Did you have a clear understanding of your role and
            responsibilities?
          </label>
          <input type="radio" name="role" className="ml-2 " />
          <label>yes</label>
          <input type="radio" name="role" className="ml-2"/> <label>No</label>
        </div>
        <div className="mt-2">
          <label>Comments:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="Comment"
            value={formData.Comment}
            onChange={handleChange}
          />
          {errors.Comment && (
            <span className="text-red-500 ml-2">{errors.Comment}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Did you feel your skills were fully utilized? </label>
          <input type="radio" name="skills" className="ml-2"/>
          <label for="yes">yes</label>
          <input type="radio" name="skills" className="ml-2" /> <label>No</label>
        </div>
        <div className="mt-2">
          <label>Comments:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="Comments"
            value={formData.Comments}
            onChange={handleChange}
          />
          {errors.Comments && (
            <span className="text-red-500 ml-2">{errors.Comments}</span>
          )}
        </div>
        <div className="mt-2">
          <label>
            were you satisfied with the recognition and feedback you received?{" "}
          </label>
          <input type="radio" name="feedback" className="ml-2"/>
          <label>yes</label>
          <input type="radio" name="feedback" className="ml-2"/> <label>No</label>
        </div>
        <div className="mt-2">
          <label>Comments:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="Commentss"
            value={formData.Commentss}
            onChange={handleChange}
          />
          {errors.Commentss && (
            <span className="text-red-500 ml-2">{errors.Commentss}</span>
          )}
        </div>
        <h1 className="mt-4 text-[#365F9F] font-bold">Suggestions</h1>
        <div className="mt-2">
          <label>What could the company have done to retain you?</label>
          <input
            type="text"
            className="border-b outline-hidden"
            name="RetainYou"
            value={formData.RetainYou}
            onChange={handleChange}
          />
          {errors.RetainYou && (
            <span className="text-red-500 ml-2">{errors.RetainYou}</span>
          )}
        </div>
        <p>What should we improve in terms of:</p>
        <div className="mt-2">
          <label>Work culture:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="WorkCulture"
            value={formData.WorkCulture}
            onChange={handleChange}
          />
          {errors.WorkCulture && (
            <span className="text-red-500 ml-2">{errors.WorkCulture}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Management:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="Management"
            value={formData.Management}
            onChange={handleChange}
          />
          {errors.Management && (
            <span className="text-red-500 ml-2">{errors.Management}</span>
          )}
        </div>
        <div className="mt-2">
          <label>Policies & Benefits:</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="PoliciesBenefits"
            value={formData.PoliciesBenefits}
            onChange={handleChange}
          />
          {errors.PoliciesBenefits && (
            <span className="text-red-500 ml-2">{errors.PoliciesBenefits}</span>
          )}
        </div>
        <div className="mt-2">
          <label>
            Would you recommend our company to others as a place to work?
          </label>
          <input type="radio" name="company" className="ml-2" />
          <label>yes</label>
          <input type="radio" name="company" className="ml-2" />
          <label>No</label>
        </div>
        <div className="mt-2">
          <label>Why/Why not?</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="Whynot"
            value={formData.Whynot}
            onChange={handleChange}
          />
          {errors.Whynot && (
            <span className="text-red-500 ml-2">{errors.Whynot}</span>
          )}
        </div>
        <div className="mt-4">
          <h1 className="text-[#365F9F] font-bold">Final Comments</h1>
        </div>
        <div className="mt-2">
          <label>Any additional feedback or suggestions?</label>
          <input
            type="text"
            className="outline-hidden border-b"
            name="feedbackOrSuggestions"
            value={formData.feedbackOrSuggestions}
            onChange={handleChange}
          />
          {errors.feedbackOrSuggestions && (
            <span className="text-red-500 ml-2">
              {errors.feedbackOrSuggestions}
            </span>
          )}
        </div>
        <h1 className="mt-4 text-[#365F9F] font-bold">Acknowledgment</h1>
        <div className="mt-4">
          <label>Employee Signature:</label>
          <input
            type="text"
            className="ml-1 outline-hidden border-b"
            name="EmployeeSignature"
            value={formData.EmployeeSignature}
            onChange={handleChange}
          />
          {errors.EmployeeSignature && (
            <span className="text-red-500 ml-2">
              {errors.EmployeeSignature}
            </span>
          )}
          <label className="ml-3">Date</label>
          <input
            type="date"
            className="ml-1 outline-hidden border-b"
            name="Date"
            value={formData.Date}
            onChange={handleChange}
          />
          {errors.Date && (
            <span className="text-red-500 ml-2">{errors.Date}</span>
          )}
        </div>
        <div className="mt-4">
          <label>HR Representative Signature: </label>
          <input
            type="text"
            className="ml-1 outline-hidden border-b"
            name="HRRepresentativeSignature"
            value={formData.HRRepresentativeSignature}
            onChange={handleChange}
          />
          {errors.HRRepresentativeSignature && (
            <span className="text-red-500 ml-2">
              {errors.HRRepresentativeSignature}
            </span>
          )}
          <label className="ml-3">Date</label>
          <input
            type="date"
            className="ml-1 outline-hidden border-b"
            name="Date"
            value={formData.Date}
            onChange={handleChange}
          />
          {errors.Date && (
            <span className="text-red-500 ml-2">{errors.Date}</span>
          )}
        </div>
        <div className="mt-8">
          <button
            type="submit"
            className="bg-[#365F9F] text-white p-2 rounded-sm"
          >
            Submit
          </button>
        </div>
      </form>
        <ToastContainer position="top-center" />
    </div>
  );
}
export default ExitInterview;
