import { useEffect, useState } from "react";
import socket from "../socket/socket";

function Dashboard(){

    const [participants,setParticipants]=useState([]);

    useEffect(()=>{

        socket.on("participantsUpdated",(list)=>{

            setParticipants(list);

        });

        return ()=>{

            socket.off("participantsUpdated");

        }

    },[]);

    const startQuiz = () => {
        socket.emit("startQuiz");
    };

    return(

        <div>

            <button onClick={startQuiz}>
                Start Quiz
            </button>

            <h1>

                Participants

                {participants.length}

            </h1>

            {
                participants.map((p)=>(

                    <div key={p.id}>

                        {p.name} - {p.code}

                    </div>

                ))
            }

        </div>

    );

}

export default Dashboard;