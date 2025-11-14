import React, { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { DevTool } from '@hookform/devtools';

let renderCount=0;

function Forms() {
  const form =useForm({
    defaultValues: async() => {
      const res =await fetch("https://jsonplaceholder.typicode.com/users/1");
      const data =await res.json()
      return {
        username:data.username,
        email:data.email,
        password:"",
         phoneNumber:["",""],
         phNumbers:[{number:""}],
         age:0,
         dob: new Date(),
/*         phoneNumber:{
          primaryNumber:"",
          secondaryNumber:"",
        }
 */        

      }
    },
    mode:"onBlur"
  });
  const {register,control,handleSubmit, formState, watch, getValues,setValue,reset} = form;
  const {errors, touchedFields, dirtyFields, isDirty, isvalid,
    isSubmitSuccessful,
    isSubmitted,
    isSubmitting,
    submitCount
  } = formState;

  console.log({isSubmitting,touchedFields,dirtyFields,isDirty})

 //const watchValues= watch()

  const {fields,append,remove}=useFieldArray({
    name:"phNumbers",
    control
  })

  renderCount++;

  const handleGetValues= ()=>{
    console.log("Get Values:", getValues(["phoneNumber","age"]))
  }

  const handleSetValue = () =>
  {
    setValue("username","testUser",{
      shouldDirty:true,
      shouldValidate:true,
      shouldTouch:true
    })
  }

  const onSubmit =(data) =>
  {
    console.log(data,"data")
  }
  
  useEffect(()=>
  {
    if(isSubmitSuccessful)
    {
      reset()
    }
  },[isSubmitSuccessful,reset])

  const onError = (errors) => {
    console.log("Form Errors:,", errors)
  }

/*   useEffect(()=>{
   const subscription= watch((value)=>{
      console.log(value)
   })
      return()=>subscription.unsubscribe()
  },[watch])
 */
  return (
    <div>
      <h1>Form Reneder count ({renderCount/2})</h1>
      <h2>Watched Value:</h2>
      <form onSubmit={handleSubmit(onSubmit,onError)} noValidate>
        <label>UserName</label>
        <input type='text' id='username'
         {...register("username",{
          required:{
            value:true,
            message:"Username is required",
           },
          validate: {
            notAdmin:(fieldValue)=>{
              return(
              fieldValue !== "Sandy123" || 
              "Enter Different username"
              )
            },
            notBlackListed:(fieldValue)=> {
              return(
                !fieldValue.endsWith("Code.com") ||
                "This domain is not supported"
              )
            }
          }
         })}
         />
         <p style={{color:"red"}}>{errors?.username?.message}</p>
         <br/>
        
        <label>Email</label>
        <input 
        type='email' 
        id='email' 
         {...register("email",{
          validate:{
            emailAvailable: async(fieldValue)=>{
              const response = await fetch(`https://jsonplaceholder.typicode.com/users?email=${fieldValue}` )
              const data = await response.json();
              return data.length == 0 || "Email already exists"

            }
          }
         })}
        /><br/>

        <label>Password</label>  
        <input type='password' id='password'
         {...register("password",{
          required:{
            value:true,
            message:"Password is required",
          }
        })}
         />
        <p style={{color:"red"}}>{errors?.password?.message}</p>

{/*         <label>primaryNumber</label>
        <input type='text' id='primaryNumber'
         {...register("phoneNumber.primaryNumber")}
         />
         <br/>
         <label>secondaryNumber</label>
        <input type='text' id='secondaryNumber'
         {...register("phoneNumber.secondaryNumber")}
         />
         <br/>
 */}

         <label>Age</label>
        <input type='number' id='age'
         {...register("age",{
          valueAsNumber:true,
          required:{
            value:true,
            message:"Age is required",
          }
        })}
         />
        <p style={{color:"red"}}>{errors?.age?.message}</p>

        <label>DOB</label>
        <input type='date' id='dob'
         {...register("dob",{
          valueAsDate:true,
          required:{
            value:true,
            message:"DOB is required",
          }
        })}
         />
        <p style={{color:"red"}}>{errors?.dob?.message}</p>



                 <label>primaryNumber</label>
        <input type='text' id='primaryNumber'
         {...register("phoneNumber.0")}
         />
         <br/>
         <label>secondaryNumber</label>
        <input type='text' id='secondaryNumber'
         {...register("phoneNumber.1")}
         />
         <br/>
        <div>
          <label>List of phone nummbers</label>
          <div>
            {fields.map((fields,index)=>{
              return(
            <div key={fields.id}>
              <input
               {...register(`phNumbers.${index}.number`)}

              />
              {index > 0 && (
                <button type='button' 
                onClick={()=>remove(index)}>
                  Remove Phone Number
                </button>
              )}
            </div>
              )
          })}
          <button type='button' onClick={()=>append({number:""})}>Add phone Number</button>
          </div>
        </div>


         <button disabled={!isDirty}>Submit</button>
         <button type='button' 
         onClick={()=>reset()}>
          Reset</button>

         <button type='button' onClick={handleGetValues}>Get field value</button>
         <button type='button' onClick={handleSetValue}>Set field value</button>

      </form>
      <DevTool control={control}/>
    </div>
  )
}

export default Forms