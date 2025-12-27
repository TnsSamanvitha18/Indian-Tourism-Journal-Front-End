import Hover from  '../hover/Hover'
import Hover1 from  '../hover/Hover1'
import Hover2 from  '../hover/Hover2'
import Hover3 from '../hover/Hover3'
import '../states/State.css'
function Kerala() {
  return(
    <div>
        <a href='https://www.keralatourism.org/'><h1 className='heading'>Kerala</h1></a>
        <h2 className='capital'>Capital: Thiruvananthapuram</h2>
        <h1 className='sideheadings'>Places To Visit</h1>
        <div className='Places'>
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1WA1672jeOEKmWEEY6OBzipH5Zq1R2OtDoQ&s"
            title="Fort Kochi"
            location="Kochi"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-kochi-india?search=200-74258;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/place/Fort+Kochi,+Kochi,+Kerala/@9.9606009,76.2396009,16z/data=!3m1!4b1!4m6!3m5!1s0x3b086d314f0b178d:0xc545233f390db43b!8m2!3d9.9657787!4d76.2421147!16zL20vMDhrZHp4?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/e9/52/a2/sunset-at-tata-tea-gardens.jpg?w=1200&h=-1&s=1"
            title="Tea Gardens"
            location="Munnar"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-munnar-india?search=200-345103;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/place/Tea+Gardens/@10.7261706,76.011401,9z/data=!4m10!1m2!2m1!1sTea+Gardens!3m6!1s0x3b07990510c1a091:0xd1da0241528ea45b!8m2!3d10.0578407!4d77.0660813!15sCgtUZWEgR2FyZGVuc1oNIgt0ZWEgZ2FyZGVuc5IBBGZhcm2aASRDaGREU1VoTk1HOW5TMFZKUTBGblNVUldhM0JFYUhCUlJSQULgAQA!16s%2Fg%2F11d_8gvd6_?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://static.toiimg.com/photo/msid-83336319,width-96,height-65.cms"
            title="Backwaters"
            location="Alleppey"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-thiruvananthapuram-india?search=200-428004;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/place/The+Great+Backwaters/@10.7247828,76.0086417,9z/data=!4m10!1m2!2m1!1sBackwaters!3m6!1s0x3b08840ecab707bf:0x8ed1609c40c6ab93!8m2!3d9.5259641!4d76.3579037!15sCgpCYWNrd2F0ZXJzWgwiCmJhY2t3YXRlcnOSAQ9uYXR1cmVfcHJlc2VydmXgAQA!16s%2Fg%2F11c54c62r_?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUBSymXJ9uPJQwl6w0d2aVuMkYjzb39czLng&s"
            title="Vembanad Lake"
            location="Kumarakom"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-kumarakom-india?search=200-341431;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/place/Vembanad+Lake/@9.6716035,76.2265831,11z/data=!3m1!4b1!4m6!3m5!1s0x3b087e25c546345d:0x3c5cd59d4c4d745c!8m2!3d9.5967665!4d76.3984537!16zL20vMDVyNHBq?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Culture and Tradition</h1>
        <div className='CultureTradition'>
            <Hover3
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Kathakali_BNC.jpg/220px-Kathakali_BNC.jpg"
            title="Kathakali"
            location="A classical dance known for its elaborate costumes, makeup, and expressive storytelling."
            locateUrl='https://www.youtube.com/watch?v=GBbcYtkqVKQ'
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdIxK-fKAUNk52Vvw3wjkjA2KVX8D951uW-Q&s"
            title="Set Mundus"
            location="Women wear the saree in a traditional style called 'set mundu,' while men wear white or cream mundus with colorful borders."
            />
            <Hover1
            imageSrc="https://jeevaniyam.in/wp-content/uploads/2023/09/onam.1.1800191.jpg"
            title="Onam"
            location="A significant harvest festival marked by feasting, cultural events, and the elaborate Onam Sadhya, a traditional vegetarian meal served on banana leaves."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ6Bh0P7_NAUEprE1hmvyb-u4nkp_NyzuO4Q&s"
            title="Harmonium"
            location="The harmonium is a popular keyboard instrument in Indian music, known for its rich sound and portability, often used in classical and folk performances."
            />
        </div>
        <h1 className='sideheadings'>Cuisine</h1>
        <div className='Cuisine'>
            <Hover1
            imageSrc="https://i.pinimg.com/564x/59/d0/fb/59d0fb5bbe00dffd857326cd4c574c83.jpg"
            title="Appam with Stew"
            location="A soft, fluffy rice pancake served with mildly spiced coconut-based stew, usually with vegetables or meat."
            />
            <Hover1
            imageSrc="https://images.squarespace-cdn.com/content/v1/578753d7d482e9c3a909de40/1567754084680-PYI15OGCX57BF357MMKN/7969908980_a992ab9bea_b.jpg?format=1500w"
            title="Sadya"
            location="A traditional vegetarian feast served on a banana leaf, featuring various curries, rice, and pickles."
            />
            <Hover1
            imageSrc="https://premasculinary.com/wp-content/uploads/2015/06/puttu-kadala-curry.jpg"
            title="Puttu and Kadala Curry"
            location="Steamed rice cake cylinders served with black chickpea curry, a breakfast favorite."
            />
            <Hover1
            imageSrc="https://www.chefkunalkapur.com/wp-content/uploads/2021/05/Malabar-Paratha-1300x867.jpg?v=1620281813"
            title="Malabar Parotta"
            location="A flaky, layered flatbread served with spicy curries, popular in the Malabar region."
            />
        </div>
        <h1 className='sideheadings'>Wild Life and Nature</h1>
        <div className='WildLife'>
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5VohgP8LdXmnInTMEI1TbVXqfuyPiVt903A&s"
            title="Periyar National Park"
            locateUrl ="https://www.google.com/maps/place/Periyar+National+Park/@9.5332924,77.1565085,13z/data=!4m10!1m2!2m1!1sPeriyar+National+Park!3m6!1s0x3b06f7f28a088c89:0x1f8406b9a08dc67b!8m2!3d9.4631378!4d77.2286518!15sChVQZXJpeWFyIE5hdGlvbmFsIFBhcmtaFyIVcGVyaXlhciBuYXRpb25hbCBwYXJrkgENbmF0aW9uYWxfcGFya-ABAA!16zL20vMDh4eGp6?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://2.bp.blogspot.com/-nnUskIASTmY/WwzgBMNmdAI/AAAAAAAAGMA/K8Gv-dXu5-4dGpJ00qOG9Fhe1a5Em-zvgCLcBGAs/s1600/Silent-Valley-National-Park-cover.jpg"
            title="Silent Valley National Park"
            locateUrl="https://www.google.com/maps/place/Silent+Valley+National+Park/@11.0694222,76.4254221,17z/data=!3m1!4b1!4m6!3m5!1s0x3ba62af225691cfd:0xf9e2a321ac787017!8m2!3d11.0694222!4d76.4280024!16zL20vMDYycjM3?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThmPb-F90ECucg7C6kibL5hMeDzVgVVwLcrA&s"
            title="Wayanad Wildlife Sanctuary"
            locateUrl= "https://www.google.com/maps/place/Wayanad+Wildlife+Sanctuary/@11.6716011,76.349602,15z/data=!4m10!1m2!2m1!1sWayanad+Wildlife+Sanctuary!3m6!1s0x3ba5c3361c6e0a53:0x90e2cb76f7e13df7!8m2!3d11.6716011!4d76.3686564!15sChpXYXlhbmFkIFdpbGRsaWZlIFNhbmN0dWFyeVocIhp3YXlhbmFkIHdpbGRsaWZlIHNhbmN0dWFyeZIBGHdpbGRsaWZlX2FuZF9zYWZhcmlfcGFya-ABAA!16zL20vMDhqZDl5?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToXaVKdshn3J3YRM2jsBRjMx2lzc0W9j_PMg&s"
            title="Thattekad Bird Sanctuary"
            locateUrl="https://www.google.com/maps/place/Thattekad+Bird+Sanctuary/@10.1298125,76.6844822,17z/data=!3m1!4b1!4m6!3m5!1s0x3b07efad2c005063:0x9323fcfb2d6e07de!8m2!3d10.1298125!4d76.6870625!16zL20vMGRmZzlk?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Shopping Destinations</h1>
        <div className='Shopping'>
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvqfaZ6cBEJ1T8PmpQoWJfC9-6tsMVv_zNNQ&s"
            title="Lulu Mall"
            locateUrl="https://www.google.com/maps/place/LuLu+International+Shopping+Mall/@10.0271483,76.3056053,17z/data=!3m1!4b1!4m6!3m5!1s0x3b080dafbed183bf:0x5951f316ba13a37e!8m2!3d10.0271483!4d76.3081856!16s%2Fm%2F065_mhh?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://imgcld.yatra.com/ytimages/image/upload/t_seo_Magnum_w_452_h_285_c_fill_g_auto_q_auto:good_f_jpg/v1464170505/Kochi_Shopping_MG_Road.jpg"
            title="MG Road"
            locateUrl="https://www.google.com/maps/place/Mahatma+Gandhi+Rd,+Kochi,+Kerala/@9.964817,76.2844842,17z/data=!3m1!4b1!4m6!3m5!1s0x3b080d5ac142675f:0x496d3b3a330d1713!8m2!3d9.964817!4d76.2870645!16s%2Fm%2F0cny67r?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhcg55oAXpelTb_RopWvcBiOeiLLyHL7HUkw&s"
            title="Broadway"
            locateUrl="https://www.google.com/maps/place/Broadway,+Ernakulam,+Kochi,+Kerala+682031/@9.9808359,76.2718781,17z/data=!3m1!4b1!4m10!1m2!2m1!1sBroadway,+Marine+Drive,+Ernakulam,+Kerala!3m6!1s0x3b080d56d1d2abb3:0xd3ebda0798040e26!8m2!3d9.9808359!4d76.2767437!15sCilCcm9hZHdheSwgTWFyaW5lIERyaXZlLCBFcm5ha3VsYW0sIEtlcmFsYZIBBXJvdXRl4AEA!16s%2Fg%2F11bxb8xq1_?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/72/d5/18/sahara-mall.jpg?w=1200&h=-1&s=1"
            title="Sahara Mall"
            locateUrl="https://www.google.com/maps/place/Sahara+Plaza/@10.6143716,74.5928953,8z/data=!3m1!5s0x3ba43b3c7c2aa24f:0x441c331f83c6cb3e!4m10!1m2!2m1!1sSahara+Mall+kerala!3m6!1s0x3ba43bcc860ad5df:0x6c0eb245b8a9d293!8m2!3d11.8910718!4d75.4664201!15sChJTYWhhcmEgTWFsbCBrZXJhbGFaFCISc2FoYXJhIG1hbGwga2VyYWxhkgEPc2hvcHBpbmdfY2VudGVy4AEA!16s%2Fg%2F11gj0wl7ty?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Historical Significance</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlGyFUDRBWdcTwxUAiZyb9vUQsG8WCnhd8yQ&s"
            title="Padmanabha Puram Palace"
            location="A traditional wooden palace of the Travancore rulers, known for its beautiful murals and intricate carvings."
            />
            <Hover1
            imageSrc="data:image/jpeg;base64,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"
            title="Mattancherry Palace"
            location="Built by the Portuguese, this palace houses stunning murals depicting Hindu legends and is also called the Dutch Palace."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ24scZuWnEXc8V-nm8ewSQ_2hqnzNHl6ItQg&s"
            title="Bekal Fort"
            location="A large coastal fort built in the 17th century, offering panoramic views of the Arabian Sea."
            />
            <Hover1
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Synagogue_Plzen_087.JPG/1200px-Synagogue_Plzen_087.JPG"
            title="Jewish Synagogue"
            location="One of the oldest synagogues in India, reflecting Kerala’s multicultural history."
            />
        </div>
        <h1 className='sideheadings'>Travel Tips</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Best Time to Visit"
            location="The ideal time to visit Kerala is between September and March for cool, dry weather."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Monsoon Precautions"
            location="If visiting during the monsoon, pack waterproof gear and be prepared for occasional travel delays."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Try Local Cuisine"
            location="Enjoy traditional Kerala meals like appam with stew, seafood, and the famous Sadhya."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Backwaters Experience"
            location="Book a houseboat in Alleppey or Kumarakom to explore Kerala’s scenic backwaters."
            />
        </div>
    </div>
)
}
export default Kerala;