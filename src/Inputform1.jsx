import { useEffect, useState } from "react";
import axios from "axios";

function Inputform1() {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState(0); 
  const [modaldata, setModaldata] = useState({
    name: "",
    email: "",
   mobile: "",
   
  });    

  const handleName = (e) => {
    setName(e.target.value);
  };

  const handleId = (e) => {
    setId(e.target.value);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value);
  };

  const handlePhone = (e) => {
    setMobile(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name,
      id,
      email,
      mobile,
    };

   
    if (mobile.length !== 10) {
      alert("check the mobile number");
      return;
    }
    axios
      .post("http://localhost:5000/post3", payload)
      .then((res) => {
        console.log("submited", res.data);
      })
      .catch((error) => {
        console.log("dishon", error.response.data.error);
        const content = error.response.data.error;
        if (content.includes("Duplicate")) {
          alert("Duplicate found");
        }
      });
  };
  const handleDelete = (id) => {
    let url = `http://localhost:5000/delete/${id}`;
    axios.delete(url).then((res) => {
      alert("Are you sure want to delete? ");
      update();
    });
  };

   const handleEdit = (edata) => {
    setModaldata(edata);
  };
  
  const [user, setUser] = useState([]);

  const update = () => {
    axios
      .get("http://localhost:5000/data")
      .then((response) => {
        setUser(response.data);
      })
      .catch((err) => {
        console.error("Fetching error", err);
      });
  };

  useEffect(() => {
    update();
  }, []);

  return (
    <>
      {/* <div className="container col-6">
        <div className="card" style={{width:"130px",height:"130px"}}>
        <form onSubmit={handleSubmit}>
          <label htmlFor="">Name</label>
          <input type="text" name="name" value={name} onChange={handleName} />
          <br></br>
          <br />
          <label htmlFor="">Id</label>
          <input type="text" name="email" value={id} onChange={handleId} />
          <br />
          <button className="btn btn-info mt-2">Submit</button>
        </form>
        </div>
      </div> */}
      <br></br> <br></br>
      <h1>INPUT FORM</h1>
      <div className="row px-3">
        <div className="col-md-4">
          <div className="card p-3 shadow">
            <form onSubmit={handleSubmit}>
              <label>Name:</label>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={handleName}
                required
              />
              <br></br> <br></br>
              <label>Id:</label>
              <input
                type="text"
                placeholder="ID"
                value={id}
                onChange={handleId}
              />
              <br></br> <br></br>
              <label>Email:</label>
              <input
                type="text"
                placeholder="email"
                value={email}
                onChange={handleEmail}
              />
              <br></br> <br></br>
              <label>Mobile No:</label>
              <input
                type="text"
                placeholder="mobile number"
                value={mobile}
                onChange={handlePhone}
              />
              <br></br>
              <br></br>
              <button className="btn btn-info mt-2 bg-success">Submit</button>
            </form>
          </div>
        </div>
      </div>
      <div className="col-4">
        <div>
          <h1 className="bg-info text-white mt-3"> Data base details</h1>
          <ul>
            {user.map((ann) => (
              <li>
                {ann.name}
                {"-"}
                {ann.email}
              </li>
            ))}
          </ul>
        </div>

        <div>
         <div className="col-md-8">
          <h3 className="text-primary">Database Records</h3>
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>name</th>
                <th>email</th>
                <th>mobile </th>
              </tr>
            </thead>
            <tbody>
              {user.map((bio) => (
                <tr key={bio.id}>
                  <td>{bio.name}</td>
                  <td>{bio.email}</td>
                  <td>{bio.mobile}</td>
                  <td>
                    <button
                      className="text-danger"
                      onClick={() => handleDelete(bio.id)}
                    >
                      DELETE
                    </button>
                  </td>
                  <td>
                      <button
                        onClick={() => handleEdit(bio)}
                        type="button"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                      >
                        Edit
                      </button>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
      <div
        className="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                New message
              </h5>
              <button
                type="button"
                className="close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="modal-body">
              <form>
                <div className="form-group">
                  <label htmlFor="recipient-name" className="col-form-label">
                    Name:
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="recipient-name"
                    value={modaldata.name}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="recipient-name" className="col-form-label">
                    Email:
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="recipient-name"
                    value={modaldata.email}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="recipient-name" className="col-form-label">
                    Mobile Number:
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    id="recipient-name"
                    value={modaldata.m_no}
                  />
                </div>

                
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button  ontype="button" className="btn btn-primary">
                Update
              </button>
            </div>
          </div>
        </div>
      </div>
      
    </>
  );
}


export default Inputform1;
