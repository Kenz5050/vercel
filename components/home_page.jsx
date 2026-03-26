function Section(props) {
    return (
        <div>

            <header>
                {props.title}
            </header>
            <p>{props.content}</p>
        </div>
    )
}



import React, { useEffect, useState } from 'react'
function homepage(props) {
    const [count, setCount] = useState(0);

    const [username, setusername] = useState("");
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");

    useEffect(() => {
        alert("welcome")
    }, [count])

    return (
        <div>
            {/* <div className="count">
                {count}
            </div>
            <div className="butt">
                <button
                    onClick={() => setCount((prev) => {
                        if (prev == 9) return prev;
                        return (prev + 1)
                    })}
                    className="button2">increase</button>



                <button
                    onClick={() => setCount((prev) => {
                        if (prev == 0) return prev;
                        return (prev - 1)
                    })}
                    className="button1">decrease</button>
            </div> */}




            <input onChange={(lod) => setusername(lod.target.value)} type="username" placeholder='username' />
            <input onChange={(lod) => setemail(lod.target.value)} type="email" placeholder='email' />
            <input type="password" placeholder='password' />



            <p>EMAIL : {email}</p>
            <p>USERNAME : {username}</p>
            <p>EMAIL : {email}</p>

        </div >
    )
}







// conditional rendering ,mapping an arrray and rendering a component

// const isAdmin = false
// function home_page() {
//     return (
//         <div>WELCOME:{isAdmin ? "Admin" : "user"}</div>
//     )
// }

// export default home_page




// const gender = "famale"
// function home_page() {
//     return (
//         <div>{gender == "male" ? "male" : gender == "female" ? "female" : "trans"}</div>
//     )
// }

// export default home_page





// const gender = "female"
// let thevalue;
// if (gender == "male") {
//     thevalue = "male"
// } else if (gender == "female") {
//     thevalue = "female"
// } else {
//     thevalue = "trans"
// }

// function home_page() {
//     return (
//         <div>{thevalue}</div>
//     )
// }

// export default home_page







// function home_page() {
//     const gender = ["KENZ", "LUCY", "MENDY", "LINDER"]
//     return (
//         <div>
//             {gender.map((item, index) =>
//                 <p key={index}>(item)</p>
//             )}
//         </div>
//     )
// }
// export default home_page







// function home_page() {
//     const mystudents = [
//         { name: "james", desc: "very hardworking", age: "36" },
//         { name: "john", desc: "very smart", age: "30 " },
//         { name: "lucy", desc: "very fast", age: "24 " }
//     ]
//     return (
//         <div>
//             {mystudents.map((student, index) => (

//                 <div key={index}>
//                     <p>name:{student.name}</p>
//                     <p>occ:{student.age}</p>
//                     <p>desc:{student.desc}</p>
//                 </div>
//             ))}

//         </div>
//     )
// }

// export default home_page












function Student({ student }) {
    return (
        <div>
            <p>name: {student.name}</p>
            <p>occ: {student.desc}</p>
            <p>desc: {student.age}</p>
        </div>
    )
}


function home_page() {
    const mystudents = [
        { name: "james", desc: "very hardworking", age: "36" },
        { name: "john", desc: "very smart", age: "30 " },
        { name: "lucy", desc: "very fast", age: "24 " }
    ]
    return (
        <div>
            {mystudents.map((student, index) => (
                <Student key={index} student={student} />
            ))}

        </div>
    )
}

export default home_page