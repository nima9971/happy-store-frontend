import { useState } from "react"
import { Axios } from "../../API/Axios"
import { ADDCAT } from "../../API/Api"

export default function AddCategory() {


    let [Data, setData] = useState({
        title: ""
    })

    let [image, setImage] = useState("")


    async function handleSubmit(e) {
        e.preventDefault()
        let form = new FormData()
        form.append("title", Data.title)
        form.append("image", image)

        try {
            let res = await Axios.post(`${ADDCAT}`, form)
            window.location.pathname = "dashboard/category"
        }catch(err) {
            console.log(err)
        }
    }

    function handleChange(e) {
        setData({...Data, [e.target.name]: e.target.value})
    }



    return(
       <div className="add-user">
    <div className="add-user-card">
        <div className="add-user-header">
            <h2 className="add-user-title">Add User</h2>
            <span className="add-user-subtitle">
                Fill the following information to create new Category.
            </span>
        </div>

        <form className="add-user-form" 
        onSubmit={(e) => handleSubmit(e)}
        >

            <div className="form-group">
                <label htmlFor="title" className="form-label">Title</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    className="form-input"
                    value={Data.title || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Category Title"
                />
            </div>

            <div className="form-group">
                <label htmlFor="image" className="form-label">Image</label>
                <input
                    id="image"
                    type="file"
                    name="image"
                    className="form-input"
                    onChange={(e) => setImage(e.target.files.item(0))}
                    placeholder="Enter Category Image"
                />
            </div>



            <button disabled={Data.title.length > 1 ? false : true} type="submit" className="form-button">
                Add Category
            </button>
        </form>
    </div>
</div>
    )
}