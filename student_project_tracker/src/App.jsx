
import { BrowserRouter, Routes, Route } from "react-router-dom";

import StudentForm from "./StudentForm";
import StudentList from "./StudentList";


function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<StudentForm />}
                />

                <Route
                    path="/students"
                    element={<StudentList />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;