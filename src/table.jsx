import { useState } from "react"
import Pagechangebutton from "./assets/pagechangebutton";

function Box({ Data }) {

    const [Userdata, setUserdata] = useState(Data)
    const [page, setPage] = useState(1);
    return (
        <>

            <h1 style={{ color: "red" }}>USER  DATA PAGE : {page}</h1>
            <table border="3">
                <thead>
                    <tr>
                     <th style={{ width: "40px" }}>id</th>
                        <th>NAME</th>
                        <th>PHONE</th>
                        <th>EMAIL</th>
                        <th style={{ backgroundColor: "red" }}>Delete</th>
                        
                    </tr>
                </thead>
                {Userdata.slice((page - 1) * 10, page * 10).map((data) => (
                    <tr>
                        <td style={{ width: "5%" }}>{data.id}</td>
                        <td>{data.NAME}</td>
                        <td>{data.Phone}</td>
                        <td>{data.email}</td>
                        <td><button style={{ fontSize:"100%" }}
                            onClick={async () => {
                                await new Promise(res => setTimeout(res, 1000));
                                setUserdata(
                                    Userdata.filter((user) => user.NAME !== data.NAME)

                                )
                            }}
                        >
                            REMOVE
                        </button></td>


                    </tr>

                ))}
            </table>
            <div className="pagefunction">
                <button className="changebutton" onClick={() => setPage(page - 1)} disabled={page===1}> Previos page</button>
                <h2 style={{ color: "grey" }}>{page-1} </h2>
                 <h1 style={{ color: "black", backgroundColor: "orange", borderRadius:"50%", width:"40PX" }}>{page}</h1>
                  <h2 style={{ color: "grey" }}>{page+1}</h2>
                <button className="changebutton" onClick={() => setPage(page + 1)} disabled={page===7}>Next page</button>


            </div>
        </>
    )

}
export default Box
