import { useEffect, useRef, useState } from "react"
import { Axios } from "../../API/Axios"
import { CAT, PRO, UPDATEPRO } from "../../API/Api"
import { useNavigate } from "react-router-dom"
import upImage from "../../Assets/images/upload.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";

export default function AddProduct() {


    let [Data, setData] = useState({
        Category: "Select option",
        title: "",
        description: "",
        price: "",
        discount: "",
        About: "",
        stock: 0
    })      

    let dummy = {
        Category: null,
        title: "dummyData",
        description: "dummyData",
        price: "3432",
        discount: "42342",
        About: "About",
        stock: 0
    }      

    let [image, setImage] = useState([])

    let [category, setCategory] = useState([])

    let upload = useRef(null)

    let [sent, setSent] = useState(false)

    let [producID , setProductID] = useState()

    let [progress, setProgress] = useState(0)

    let progressRef = useRef([])

    let ids = useRef([])

    let nav = useNavigate();


    useEffect(() => {
        Axios.get(`${CAT}`)
        .then((data) => setCategory(data.data))
    },[])



    async function handleSubmit(e) {
        e.preventDefault();

        let sent = new FormData();
        sent.append("category", Data.Category)
        sent.append("title", Data.title)
        sent.append("description", Data.description)
        sent.append("price", Data.price)
        sent.append("discount", Data.discount)
        sent.append("About", Data.About)
        sent.append("stock", Data.stock)
        
        // for(let i = 0; image.length > i; i++) {
        //     sent.append("images[]", image[i])
        // }

        try{
            await Axios.post(`${UPDATEPRO}${producID}`, sent)
            nav("/dashboard")
        }catch(err){
            console.log(err)
        }

    }

    function handleUploadImage() {
        upload.current.click()
    }

    async function handleSubmitForm() {

        try {
            let res = await Axios.post(`${PRO}/add`, dummy)
            setProductID(res.data.id)
        }catch(err) {
            console.log(err)
        }

    }

    function handleChange(e) {
        setData({...Data, [e.target.name]: e.target.value})
        setSent(true)
        if( sent !== true) {
            handleSubmitForm()
        }
    }

    let j = useRef(-1)


    async function handleImages(e) {
        setImage((prev) => [...prev, ...e.target.files])
        let Images = e.target.files
        for( let i = 0; Images.length > i; i++) {
            j.current++
            let imagesForm = new FormData()
            imagesForm.append("image", Images[i])
            imagesForm.append("product_id", producID)

            try {
                let res = await Axios.post(`product-img/add`, imagesForm, {
                onUploadProgress: (ProgressEvent) => {
                    let {total, loaded} = ProgressEvent
                    let percent = Math.floor((loaded * 100) / total)
                    
                    progressRef.current[j.current].style.width = `${percent}%`
                    progressRef.current[j.current].setAttribute("percent", `${percent}`)

                    // ids.current[j.current] = res.data.id
                }
            })
            ids.current[j.current] = res.data.id
            }catch(err) {
                console.log(err)
            }


        }
    }

    // console.log(ids.current)

    async function handleImageServer(index, imag) {

        let findId = ids.current[index]

        setImage((prev) => prev.filter((img) => img !== imag))
        ids.current = ids.current.filter((id) => id !== findId)
        --j.current
        
        try {
            let res = await Axios.delete(`product-img/${findId}`)

        }catch(err) {
            console.log(err)
        }

    }


    let showCat = category.map((cat, key) => <option key={key} value={cat.id}>{cat.title}</option>)

    let displayImages = image.map((img, index) => (
  <div className="upload-item" key={`${img.name}-${index}`}>
    <div className="upload-file-info">
      <img
        src={URL.createObjectURL(img)}
        alt={img.name}
        className="upload-preview"
      />

      <div className="upload-file-size">
        Image size: {(img.size / (1024 * 1024)).toFixed(2)} MB
      </div>
    </div>

    <div className="upload-progress">
      <span
      ref={(e) => progressRef.current[index] = e}
        className="upload-progress__fill"
      />
    </div>

     <span onClick={() => handleImageServer(index, img)} className="upload-delete">
  <FontAwesomeIcon icon={faXmark} className="delete-icon" />
  <span className="delete-spinner"></span>
  <FontAwesomeIcon icon={faCheck} className="delete-check" />
  <span className="delete-firework">✦</span>
</span>
  </div>
));
   


    return(
        <div className="add-user">
    <div className="add-user-card">
        <div className="add-user-header">
            <h2 className="add-user-title">Add Product</h2>
            <span className="add-user-subtitle">
                Fill the following information to create new Product.
            </span>
        </div>

        <form className="add-user-form" 
        onSubmit={(e) => handleSubmit(e)}
        >

            <div className="form-group">
                <label htmlFor="category" className="form-label">Category</label>
                <select 
                    id="category" 
                    name="Category" 
                    className="form-input"
                    value={Data.Category} 
                    onChange={(e) => handleChange(e)}
                >
                    <option value="">Select option</option>
                    {showCat}
                </select>
            </div>

            <div className="form-group">
                <label htmlFor="name" className="form-label">Title</label>
                <input
                    disabled={!sent}
                    id="name"
                    type="text"
                    name="title"
                    className="form-input"
                    value={Data.title || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter user's name"
                />
            </div>

            <div className="form-group">
                <label htmlFor="description" className="form-label">Description</label>
                <input
                    disabled={!sent}
                    id="description"
                    type="text"
                    name="description"
                    className="form-input"
                    value={Data.description}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product description"
                />
            </div>

            <div className="form-group">
                <label htmlFor="price" className="form-label">Price</label>
                <input
                    disabled={!sent}
                    id="price"
                    type="text"
                    name="price"
                    className="form-input"
                    value={Data.price || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product Price"
                />
            </div>

            <div className="form-group">
                <label htmlFor="discount" className="form-label">Discount</label>
                <input
                    disabled={!sent}
                    id="discount"
                    type="text"
                    name="discount"
                    className="form-input"
                    value={Data.discount || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product Discount"
                />
            </div>

            <div className="form-group">
                <label htmlFor="About" className="form-label">About</label>
                <input
                    disabled={!sent}
                    id="About"
                    type="text"
                    name="About"
                    className="form-input"
                    value={Data.About || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product About"
                />
            </div>

            <div className="form-group">
                <label htmlFor="stock" className="form-label">Stocks</label>
                <input
                    disabled={!sent}
                    id="stock"
                    type="number"
                    name="stock"
                    className="form-input"
                    value={Data.stock || ""}
                    onChange={(e) => handleChange(e)}
                    placeholder="Enter Product About"
                />
            </div>

            <div className="form-group">
  <label htmlFor="image" className="form-label">
    Images
  </label>

  <input
    disabled={!sent}
    hidden
    ref={upload}
    multiple
    id="image"
    type="file"
    name="image"
    accept="image/*"
    className="form-input"
    onChange={handleImages}
  />

  <button
    type="button"
    className="image-upload"
    onClick={handleUploadImage}
  >
    <img src={upImage} alt="" className="image-upload__icon" />
    <span className="image-upload__text">
      <strong>Add product images</strong>
      <small>Choose one or more images from your device</small>
    </span>
    <span className="image-upload__arrow" aria-hidden="true">↗</span>
  </button>

  {image?.length > 0 && (
    <div className="image-upload__files" aria-live="polite">
      {image.map((file, index) => (
        <span className="image-upload__file" key={`${file.name}-${index}`}>
          {file.name}
        </span>
      ))}
    </div>
  )}
 </div>

            <div>
                {displayImages} 
            </div>

            <button type="submit" className="form-button">
                Add Product
            </button>
        </form>
    </div>
 </div>
    )
}