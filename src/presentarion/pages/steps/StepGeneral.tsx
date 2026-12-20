import { useEffect, useState } from 'react'
import WidzarBody from '../widzars/WidzarBody'
import UserForm from '../UserForm'
import DireccionForm from '../DireccionForm';

type Props = {}


function StepGeneral({}: Props) {

const [step, setStep] = useState(1);


    const onNext = ()=> {
        setStep(2);
        console.log("muesta" + step)
    }

    const onBack = ()=> {
        setStep(1);
        console.log("muesta dos" + step)
    }

     useEffect(() => {
        console.log("STEP ACTUAL:", step);
    }, [step]);

  return (
    <>
    <WidzarBody>
        {
            step === 1 && <UserForm onNext={onNext}></UserForm>
        }
          {
            step === 2 && <DireccionForm onBack={onBack} ></DireccionForm>
        }
        
    </WidzarBody>
    </>
  )
}

export default StepGeneral