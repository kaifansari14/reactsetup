import { useState } from "react"
const App = () => {
    // JavaScript code in react this is the way to right is in react
    const [age, setAge] = useState(15);
    const [hobbies, setHobbies] = useState(["My Hobbies:-", "Racing", "Coding"])

    const FullName = "kaif Ansari"

    function addAge() {
        setAge(age + 1)
    }

    function subAge() {
        setAge(age - 1)
    }



    return (
        <>


            <h1 className="bg-red-500 flex text-center">My Details</h1>
            <p>Full Name : {FullName} </p>
            <p>Age :  {age}</p>
            <p>Status : {age >= 18 ? "Adult" : "Minor"}</p>


            {age >= 20 && <p>Senior Citizen</p>}


            {
                hobbies.map((x, i) =>
                (

                    <p key={i}>{x}</p>

                )
                )
            }


            <button
                onClick={addAge}
                className="bg-blue-500 text-white text-center p-2 m-2 text-2xl rounded-xl cursor-pointer"
            >Increase Your Age</button>

            <button
                onClick={subAge}
                className="bg-blue-500 text-white text-center p-2 m-2 text-2xl rounded-xl cursor-pointer"
            >Correct Your Age</button>

        </>
    )
}

export default App 