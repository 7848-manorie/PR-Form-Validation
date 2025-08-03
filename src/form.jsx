import {  useState } from "react";

function Form() {
    const [formdata, setformdata] = useState({
        name: '',
        id: '',
        email: '',
        phone: '',
        password: '',
        age: '',
        gender: '',
        address: '',

    });

    const [errors,setErrors]=useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setformdata((prevdata) => ({
            ...prevdata,
            [name]: value
        }));

        setErrors((prevdata) => ({
            ...prevdata,
            [name]: "0",
        }));
        
    };

    const validate = () => {
        const newError={};
        const emailrange=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!formdata.name.trim()){
            newError.name="Name is required...";
        }
        if (!formdata.id.trim()) {
        newError.id = "ID is required...";
    }
        if(!formdata.email.trim()){
            newError.email="Email is required...";
        }
        if (!formdata.phone.trim()) {
        newError.phone = "Phone number is required...";
    } else if (!/^\d{10}$/.test(formdata.phone)) {
        newError.phone = "Phone must be 10 digits";
    }
        else if(!emailrange.test(formdata.email)){
            newError.email="invalid email id";
        }
        if(!formdata.age.trim()){
            newError.age="age is required...";
        }
        else if(isNaN(formdata.age)||Number(formdata.age)<1){
            newError.age="invalid age";
        }
        if(!formdata.password.trim()){
            newError.password="password is required...";
        }
        else if(formdata.password.length<6){
            newError.password="password must be atleast 6 characters";
        }
         if(!formdata.gender.trim()){
            newError.gender="select gender";
        }
        if (!formdata.address.trim()) {
        newError.address = "Address is required...";
    } else if (formdata.address.length < 10) {
        newError.address = "Address must be at least 10 characters";
    }


        setErrors(newError);
        return Object.keys(newError).length===0;
    };

    const handlesubmit = (e) => {
        e.preventDefault();
       if(validate()){
             alert(`
            name:${formdata.name}
            id:${formdata.id}
            email:${formdata.email}
            phone:${formdata.phone}
            password:${formdata.password}
            age:${formdata.age}
            gender:${formdata.gender}
            address:${formdata.address}
        `);
       }
       
    };

    return (
        <>
            <div className="form">
                <form onSubmit={handlesubmit}>
                    <h2 className="form-heading">Form Handling</h2>

                   <div className="form-fields">
                     <div className="form-control">
                        <label>name - </label>
                        <input type="text" name="name" placeholder="enter name" value={formdata.name} onChange={handleChange} />
                        {errors.name && <p>{errors.name}</p>}
                    </div>

                    <div className="form-control">
                        <label>id - </label>
                        <input type="number" name="id" placeholder="enter id" value={formdata.id} onChange={handleChange} />
                        {errors.id && <p>{errors.id}</p>}
                    </div>

                    <div className="form-control">
                        <label>email - </label>
                        <input type="email" name="email" placeholder="enter email" value={formdata.email} onChange={handleChange} />
                        {errors.email && <p>{errors.email}</p>}

                    </div>

                    <div className="form-control">
                        <label>phone - </label>
                        <input type="number" name="phone" placeholder="enter phone" value={formdata.phone} onChange={handleChange} />
                        {errors.phone && <p>{errors.phone}</p>}
                    </div>

                    <div className="form-control">
                        <label>password - </label>
                        <input type="password" name="password" placeholder="enter password" value={formdata.password} onChange={handleChange} />
                        {errors.password && <p>{errors.password}</p>}
                    </div>

                    <div className="form-control">
                        <label>age - </label>
                        <input type="number" name="age" placeholder="enter age" value={formdata.age} onChange={handleChange} />
                        {errors.age && <p>{errors.age}</p>}
                    </div>

                    <div className="form-control">
                        <label>gender   
                        <input type="radio" name="gender"  value="male" checked={formdata.gender==="male"} onChange={handleChange} />male
                      
                            <input type="radio" name="gender"  value="female" checked={formdata.gender==="female"} onChange={handleChange} />female
                       
                            <input type="radio" name="gender"  value="others" checked={formdata.gender==="others"} onChange={handleChange} />others
                        </label>
                        {errors.gender && <p>{errors.gender}</p>}
                    </div>

                    <div className="form-control">
                        <label>address - </label>
                        <textarea name="address" placeholder="enter address" value={formdata.address} onChange={handleChange}></textarea>
                        {errors.address && <p>{errors.address}</p>}
                    </div>

                   </div>
                    <button type="submit">submit</button>
                </form>
            </div>
        </>
    )
}
export default Form;