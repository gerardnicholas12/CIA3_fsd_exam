import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function StudentForm() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const navigate = useNavigate();


    const onSubmit = async (data) => {

        try {

            await axios.post(
                "http://localhost:5000/students",
                data
            );

            alert("Student registered successfully!");

            navigate("/students");

        } catch (error) {

            alert(error.response?.data?.message || "Error registering student");

        }

    };


    return (

        <div>

            <h1>Student Project Tracker</h1>

            <form id="studentForm" onSubmit={handleSubmit(onSubmit)}>


                {/* NAME */}

                <label>Name</label>

                <input
                    type="text"
                    {...register("name", {
                        required: "Name is required",
                        minLength: {
                            value: 3,
                            message: "Name must contain at least 3 characters"
                        }
                    })}
                />

                {errors.name && (
                    <p>{errors.name.message}</p>
                )}


                {/* REGISTRATION NUMBER */}

                <label>Registration Number</label>

                <input
                    type="text"
                    {...register("registrationNo", {
                        required: "Registration number is required"
                    })}
                />

                {errors.registrationNo && (
                    <p>{errors.registrationNo.message}</p>
                )}


                {/* CLASS */}

                <label>Class</label>

                <input
                    type="text"
                    {...register("className", {
                        required: "Class is required"
                    })}
                />

                {errors.className && (
                    <p>{errors.className.message}</p>
                )}


                {/* PROJECT STATUS */}

                <label>Project Status</label>

                <select
                    {...register("ProjectStatus", {
                        required: "Please select project status"
                    })}
                    />

                    <option value="Proposed">Select Project Status </option>

                    <option value="Proposed Status">Proposed Status</option>

                    <option value="In Progress">In Progress</option>

                    <option value="Completed">Completed</option>

                   
                </select>

                {errors.projectStatus && (
                    <p>{errors.projectStatus.message}</p>
                )}
                {/* Project Title */}
                <label>Project Title</label>
                <input
                    type="text"
                    {...register("projectTitle", {
                        required: "Project title is required"
                    })}
                />
                {errors.projectTitle && (
                    <p>{errors.projectTitle.message}</p>
                )}
                {/*Technology Used */}
                <label>Technology Used</label>
                <input
                    type="text"
                    {...register("technologyUsed", {
                        required: "Technology used is required"
                    })}
                />
                {errors.technologyUsed && (
                    <p>{errors.technologyUsed.message}</p>
                )}

                {/* GUIDE NAME*/}

                <label>Guide Name</label>
                <input 
                    type="text"
                    {...register("guideName", {
                        required: "Guide name is required"
                    })}
                />
                {errors.guideName && (
                    <p>{errors.guideName.message}</p>
                )}

                {/* SUBMISSION DATE */}

                <label>Submission Date </label>
                <input
                    type="date"
                    {...register("submissionDate", {
                        required: "Submission date is required"
                    })}
                />
                {errors.submissionDate && (
                    <p>{errors.submissionDate.message}</p>
                )}

                <br />

                <button type="submit" id="submitButton" className="submitButton">
                    Upload Project
                </button>

            </form>

        </div>

    );

}

export default StudentForm;