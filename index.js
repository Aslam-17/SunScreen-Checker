import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
const port = 3000;
const API_URl = "https://api.openuv.io/api/v1/uv?";
const API_KEY = "openuv-p7zjfrmi679p3v-io";


app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended: true}));

app.get("/",(req,res)=>{
    res.render("index.ejs",{sunscreen : "default"});
});
app.post("/check",async (req,res)=>{
    const lat = req.body.lat;
    const lng = req.body.lng;
    let apply = "default";
    try{
        const response = await axios.get(`${API_URl}lat=${lat}&lng=${lng}`,
            {
                headers : {
                    "x-access-token" : API_KEY
                }
            }
        );
        const result = response.data.result.uv_max;
        
        console.log(result);
        if(result > 3){
            apply = "sunny";
        }
        else{
            apply = "snowy";
        }
        res.render("index.ejs",{
            sunscreen:apply
        });
    }
    catch(error){
        res.render("index.ejs",{
            sunscreen : "No there is some thing wrong try again later"
        });
    }
});

app.listen(port,()=>{
    console.log(`Listening on port ${port}`);
});
