import { useRef } from "react";

function SubmitButton() {
  const isSubmitting = useRef(false);

  const handleSubmit = () => {
    if (isSubmitting.current) {
      console.log("Already submitting...");
      return;
    }

    isSubmitting.current = true;
    console.log("Submitting...");

    setTimeout(() => {
      console.log("Done!");
      isSubmitting.current = false;
    }, 2000);
  };

  return <button onClick={handleSubmit}>Submit</button>;
}

export default SubmitButton