/*
import React, { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (name.trim() === '') {
      newErrors.name = 'Employee name is required';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (password.length < 6) {
      newErrors.password = 'Password must contain at least 6 characters';
    }

    setErrors(newErrors);
    setSuccess('');

    if (Object.keys(newErrors).length === 0) {
      setSuccess('Employee registered successfully!');
      setName('');
      setEmail('');
      setPassword('');
    }
  };

  return (
    <div>
      <h1>Employee Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <label>Employee Name:</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p style={{ color: 'red' }}>{errors.name}</p>

        <label>Email:</label>
        <br />
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <p style={{ color: 'red' }}>{errors.email}</p>

        <label>Password:</label>
        <br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <p style={{ color: 'red' }}>{errors.password}</p>

        <button type="submit">Register</button>
      </form>

      <h3 style={{ color: 'green' }}>{success}</h3>
    </div>
  );
}

export default App;



/*





/*


import React from 'react'
import { useState } from 'react';
const App = () => {
  const {name,setname}=useState('');
  const {password,setpassword}=useState('');
  const {email,setemail}=useState('');
  const {error,seterror}=useState({});
  const {success,setSuccess}=useState('');

  const handleform=(e)=>{
    e.preventDefault();

    let newerror={}
  if(name.trim()==='')
  {
    newerror.name="name ka error";
  }
  if(" ".test(email))
  {
    newerror.email="jsbkjsk";
  }
  if(password.length<=0)
  {
    newerror.password="pass ka error"
  }
  seterror(error);
  setSuccess('');

  if(Object.keys(newerror).length===0)
  {
    setSuccess('form subbmitted not')
    setname('');
    setemail('');
    setpassword('');
    
  }

  }

  return (
    <div>
      <form onSubmit={handleform}>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
        <p>{error.name}</p>
        <input type='text' value={email} onChange={(e)=>setemail(e.target.value)}/>
        <p>{error.password}</p>
        <input type=" password" value={password} on onChange={(e)=>{setpassword(e.target.value)}}/>
        {error.password}
        <button type='submit'>submit</button>
<p>{succes}</p>
      </form>
      
    </div>
  )
}

export default App
*/


/*
import React from 'react'
import { useState } from 'react'

const App = () => {
  const[name,setn]=useState('')
  const[pass,setpass]=useState('')
  const[email,setem]=useState('')

  const[ner,setner]=useState(
    {
      ep:'',
      ee:'',
    }
  )
  const[suc,setsuc]=useState('')

  const change=(e)=>{
    e.preventDefault()
    
    if(pass.length<6)
    {
      setner({...ner,ep:"password is less than 6 character"})
      setsuc('')
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    {
      setner({...ner,ee:"error in email"})
      setsuc('')
    }
    if(pass.length>6 && (/^[^\s@]+@[^\s@]+\.[^\s@]+$/).test(email))
    {
      setsuc("successful")
    }
    
  }

  return (
    <>
    <form onSubmit={change}>
      Employee name <br/>
      <input type='text' value={name} onChange={(e)=>{setn(e.target.value)}}/>
      <br/>
      Employee password 
      <br/>
      <input type='password' value={pass} onChange={(e)=>{setpass(e.target.value)}}/>
      <br/>
      <p>{ner.ep}</p>
      <br/>
      Employee email
      <br/>
      <input type='text' value={email} onChange={(e)=>{setem(e.target.value)}}/>
      <br/>
      <p>{ner.ee}</p>
      <br/>

      <button type='submit'>Submit</button>
      <br/>
      <p>{suc}</p>
    </form>
      
    </>
  )
}

export default App
*/




import { useState } from 'react'

const App = () => {
  const [name, setn] = useState('')
  const [pass, setpass] = useState('')
  const [email, setem] = useState('')

  const [ner, setner] = useState({
    ep: '',
    ee: '',
  })

  const [suc, setsuc] = useState('')

  const change = (e) => {
    e.preventDefault()

    let errors = {
      ep: '',
      ee: '',
    }

    if (pass.length < 6) {
      errors.ep = "Password must be at least 6 characters"
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.ee = "Error in email"
    }

    setner(errors)

    if (pass.length >= 6 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setsuc("Successful")
    }
    else {
      setsuc('')
    }
  }

  return (
    <>
      <form onSubmit={change}>
        Employee name <br />
        <input
          type='text'
          value={name}
          onChange={(e) => setn(e.target.value)}
        />

        <br />

        Employee password <br />
        <input
          type='password'
          value={pass}
          onChange={(e) => setpass(e.target.value)}
        />

        <p>{ner.ep}</p>

        Employee email <br />
        <input
          type='text'
          value={email}
          onChange={(e) => setem(e.target.value)}
        />

        <p>{ner.ee}</p>

        <button type='submit'>Submit</button>

        <p>{suc}</p>
      </form>
    </>
  )
}

export default App
