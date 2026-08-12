StudentList

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function StudentList() {

    const [students, setStudents] = useState([]);

    const navigate = useNavigate();


    // GET STUDENTS

    const getStudents = async () => {

        const response = await axios.get(
            "http://localhost:5000/students"
        );

        setStudents(response.data);

    };


    // DELETE STUDENT

    const deleteStudent = async (id) => {

        if (!window.confirm("Delete this student?")) {
            return;
        }

        await axios.delete(
            `http://localhost:5000/students/${id}`
        );

        getStudents();

    };


    // LOAD STUDENTS

    useEffect(() => {

        getStudents();

    }, []);


    return (

        <div>

            <h1>Student Projects</h1>


            <button onClick={() => navigate("/")}>
                Upload New Project
            </button>


            <br />
            <br />


            <table border="1">

                <thead>

                    <tr>

                        <th>Name</th>
                        <th>Registration No</th>
                        <th>Class</th>
                        <th>Section</th>
                        <th>Department</th>
                        <th>Gender</th>
                        <th>Actions</th>

                    </tr>

                </thead>


                <tbody>

                    {students.map((student) => (

                        <tr key={student._id}>

                            <td>{student.name}</td>

                            <td>
                                {student.registrationNo}
                            </td>

                            <td>
                                {student.className}
                            </td>

                            <td>
                                {student.section}
                            </td>

                            <td>
                                {student.department}
                            </td>

                            <td>
                                {student.gender}
                            </td>

                            <td>

                                <button
                                    onClick={() =>
                                        navigate(
                                            `/edit/${student._id}`
                                        )
                                    }
                                >
                                    Edit
                                </button>


                                <button
                                    onClick={() =>
                                        deleteStudent(student._id)
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default StudentList;