import { createSlice } from "@reduxjs/toolkit";
import userData from "../UserData.json";
import facultyData from "../FacultyData.json";

const Authslice = createSlice({
    name: 'auth',
    initialState: {
        user: {},
        role: null,

    },
    reducers: {
        login: (state, action) => {

            const student = userData.students.find((user, index) => {
                return user.username === action.payload.username;
            });

            const faculty = facultyData.faculty.find((user, index) => {
                return user.username === action.payload.username;
            })

            if (student && student.password === action.payload.password) {
                state.user = { ...student };
                state.role = 'student';
                localStorage.setItem("user", JSON.stringify(state.user));
                localStorage.setItem("role",JSON.stringify(state.role))
            }
            else if (faculty && faculty.password === action.payload.password) {
                state.user = { ...faculty };
                state.role = 'faculty';
                localStorage.setItem("user", JSON.stringify(state.user));
                localStorage.setItem("role",JSON.stringify(state.role))
            }

            else {
                action.payload.status = "failed";
                return alert("Invalid credentials");
            }
        },

        logout: (state) => {
            state.user = {};
            state.role = null;
            localStorage.removeItem("user");
            localStorage.removeItem("role");

        },
    }
});

export const { login, logout } = Authslice.actions;
export default Authslice.reducer;
