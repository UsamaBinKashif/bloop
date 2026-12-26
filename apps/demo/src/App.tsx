import { add, Toaster, update } from "bloop-toast";

function App() {
  function upload() {
    const id = add("uploading")
    setTimeout(() => {
      update(id, "uploaded", "success")
    }, 2000)
  }
  return (
    <>
      <button onClick={() => add("Saved", "success")}>Save</button>
      <button onClick={upload}>Upload</button>
      <Toaster />
    </>
  );
}

export default App;