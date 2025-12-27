import Hover from  '../hover/Hover'
import Hover1 from  '../hover/Hover1'
import Hover2 from  '../hover/Hover2'
import Hover3 from '../hover/Hover3'
import '../states/State.css'
function Jharkhand() {
  return(
    <div>
        <a href='https://tourism.jharkhand.gov.in/'><h1 className='heading'>Jharkhand</h1></a>
        <h2 className='capital'>Capital: Ranchi</h2>
        <h1 className='sideheadings'>Places To Visit</h1>
        <div className='Places'>
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnPIpeKYb0D96CQxBI_auqrPleye1fbN5yMw&s"
            title="Hundru Falls"
            location="Ranchi"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-ranchi-india?search=200-64974;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/search/Hundru+Falls/@23.4484918,85.6564774,15z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOG2P5ysGsII9f9Kyu9r0K77WwAHufOwfbIQ&s"
            title="Maithon Dam"
            location="Dhanbad"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-dhanbad-india?search=200-424274;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/place/QQFX%2BC27+Maithon+Dam,+Dist,+Amtalla,+Maithon,+Jharkhand+828207/@23.7734998,86.7949474,17z/data=!3m1!4b1!4m6!3m5!1s0x39f6ddb4728540f3:0x6760fc41375362e0!8m2!3d23.7734998!4d86.7975277!16s%2Fm%2F0403r53?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv0UOErB7fE7D7rujz_zZ5YjYh888jHwB8BQ&s"
            title="Netarhat Hills"
            location="Netarhat"
            bookUrl="https://www.trivago.in/en-IN/lm/guesthouse-hotel-sunrise-netarhat-ranchi?search=100-19382268;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/search/Netarhat+Hills/@23.5804351,84.1998123,11z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/1/1d/Palamau_Fort.jpg"
            title="Palamu Fort"
            location="Palamu"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-ranchi-india?search=200-64974;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/place/Palamu+Fort/@23.8949232,84.2271105,17z/data=!3m1!4b1!4m6!3m5!1s0x398b825513aaaaab:0x3de79986a9e2ca85!8m2!3d23.8949232!4d84.2296908!16s%2Fm%2F05h5d9t?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Culture and Tradition</h1>
        <div className='CultureTradition'>
            <Hover3
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyofKYksJ5Q4JgrgmOTHedMUafqzDQ4wCbNw&s"
            title="Chhau"
            location="A tribal martial dance that blends storytelling, music, and masked performances, particularly popular during festivals."
            locateUrl='https://www.youtube.com/watch?v=p1LVv1mNUQQ&t=1s'
            />
            <Hover1
            imageSrc="https://www.utsavpedia.com/wp-content/uploads/2013/07/Traditional-Costume-of-Jharkhand3.jpg"
            title="Panchi and Parhan"
            location="Traditional attire for women, consisting of a long skirt and a dupatta , often worn by tribal communities."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFJbof2rbGQbrx_Qo58kmhtHbEjP8D3UeSuw&s"
            title="Sarhul"
            location="A major tribal festival marking the beginning of the new year, celebrated with nature worship and tribal dances."
            />
            <Hover1
            imageSrc="https://source.boomplaymusic.com/group10/M00/08/09/4103ec9449274196b800316bd4117c27_464_464.jpg"
            title="Nagpuri Songs"
            location="Traditional folk music accompanied by instruments like the dhol and nagada, popular in tribal ceremonies and festivals."
            />
        </div>
        <h1 className='sideheadings'>Cuisine</h1>
        <div className='Cuisine'>
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAUWakFsA0RV3HUUOqvKmdUxdYHScCQJGYDA&s"
            title="Litti Chokha"
            location="A staple dish made of wheat dough balls (Litti) stuffed with roasted gram flour and served with mashed vegetables."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwowbGj7fJ2qrnyyTdMm8CitcJ0mhZkelNMA&s"
            title="Dhuska"
            location="A deep-fried rice flour snack, often served with spicy chutney or curry, popular during festivals."
            />
            <Hover1
            imageSrc="https://www.villagesquare.in/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-24-at-10.37.35-AM-1.jpeg"
            title="Thekua"
            location="A sweet snack made from wheat flour, jaggery, and coconut, typically prepared during Chhath Puja."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQESfPw6W5zbv5PCmLTgZFmKmkjFNcLEB7dNQ&s"
            title="Rugra"
            location="A seasonal mushroom-like dish, cooked with spices and often considered a delicacy among Jharkhand’s tribal communities."
            />
        </div>
        <h1 className='sideheadings'>Wild Life and Nature</h1>
        <div className='WildLife'>
            <Hover2
            imageSrc="https://images.nativeplanet.com/img/2013/09/25-elephants.jpg"
            title="Betla National Park"
            locateUrl ="https://www.google.com/maps/place/Betla+National+Park/@23.8856486,84.1898179,17z/data=!3m1!4b1!4m6!3m5!1s0x398b837be6d19761:0xb1a90adf2189a235!8m2!3d23.8856486!4d84.1923982!16zL20vMDhfcWts?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqhKthHpEAuFVD1IvCnyLwxndhCDs0yn_0Gg&s"
            title="Dalma Wildlife Sanctuary"
            locateUrl="https://www.google.com/maps/place/Dalma+Wildlife+Sanctuary/@22.8965883,86.2035224,17z/data=!3m1!4b1!4m6!3m5!1s0x39f5e05456f688c9:0x2dfa7d14fef4da3e!8m2!3d22.8965883!4d86.2061027!16s%2Fm%2F0jl0y7q?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="data:image/jpeg;base64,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"
            title="Hazaribagh Wildlife Sanctuary "
            locateUrl= "https://www.google.com/maps/place/Hazaribagh+Wildlife+Sanctuary/@24.142977,85.3796224,17z/data=!3m1!4b1!4m6!3m5!1s0x39f363bdb5c8055d:0x2d35637ceb4c54f0!8m2!3d24.142977!4d85.3822027!16zL20vMDdmYzls?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSot7iQWOXGyYHAIHOPHN2kr0szMT_uWnuBCA&s"
            title="Palamau Tiger Reserve"
            locateUrl="https://www.google.com/maps/place/Palamau+Tiger+Reserve/@23.6849645,84.2326919,17z/data=!3m1!4b1!4m6!3m5!1s0x398b9fa39a4a1227:0x88694db2aeee532a!8m2!3d23.6849645!4d84.2352722!16s%2Fm%2F04n4xmd?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Shopping Destinations</h1>
        <div className='Shopping'>
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuM_b7CTHYEEiousd-g9TXhz-BQUr2MnSsqg&s"
            title="Jamshedpur Market "
            locateUrl="https://www.google.com/maps/place/Sakchi+Market/@22.7884856,86.1895826,14z/data=!4m10!1m2!2m1!1sJamshedpur+Market+!3m6!1s0x39f5e30f707f839b:0x529561df5fb702eb!8m2!3d22.8046735!4d86.2049027!15sChFKYW1zaGVkcHVyIE1hcmtldFoTIhFqYW1zaGVkcHVyIG1hcmtldJIBBm1hcmtldOABAA!16s%2Fg%2F11hbbyk1h1?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://pbs.twimg.com/media/D3xAQ79XkAAyY96.jpg"
            title="Firayalal Chowk"
            locateUrl="https://www.google.com/maps/place/Albert+Ekka+Chowk,+Ahirtoli,+Ranchi,+Jharkhand+834001/@23.3701213,85.3223769,17z/data=!3m1!4b1!4m6!3m5!1s0x39f4e10f974ecd45:0x4f001d2580aad6d5!8m2!3d23.3701213!4d85.3249572!16s%2Fg%2F11cmzd3hcy?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://www.imagesbof.in/wp-content/uploads/2022/03/Nucleus-Mall-Ranchi.jpg"
            title="Nucleus Mall"
            locateUrl="https://www.google.com/maps/place/98GJ%2BVHW+Nucleus+Mall,+Circular+Rd,+Lalpur,+Ranchi,+Jharkhand+834001/@23.3773969,85.3290576,17z/data=!3m1!4b1!4m6!3m5!1s0x39f4e1139dee9ad9:0x5057c86f2d34ec48!8m2!3d23.3773969!4d85.3316325!16s%2Fg%2F11g079xn98?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT3TRwy92ZGwYWsZUdZd5gq68mZ0Wsa8k1xA&s"
            title="Hazaribagh Market"
            locateUrl="https://www.google.com/maps/place/BM+Market+Hazaribag/@23.997006,85.3481102,14z/data=!4m10!1m2!2m1!1sHazaribagh+Market!3m6!1s0x39f49ea782fe385b:0x5a1da5070c59945b!8m2!3d23.9933689!4d85.3544676!15sChFIYXphcmliYWdoIE1hcmtldFoTIhFoYXphcmliYWdoIG1hcmtldJIBBm1hcmtldOABAA!16s%2Fg%2F1hm56t8fv?entry=ttu&g_ep=EgoyMDI0MDkyOS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Historical Significance</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/1/1d/Palamau_Fort.jpg"
            title="Palamu Fort"
            location="An ancient fort from the Chero dynasty, known for its unique architecture and historical significance in Jharkhand’s tribal history."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwABHpMCyLO12rAWu-sXCKsKQWfWRj0uzwgQ&s"
            title="Ranchi Hill"
            location="An important landmark with a temple dedicated to Lord Shiva, offering panoramic views and historical relevance."
            />
            <Hover1
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/9/95/17th_century_Jagannath_temple_Ranchi_Jharkhand_-_9.jpg"
            title="Jagannath Temple"
            location="A 17th-century temple, similar to the famous Puri Jagannath Temple, and a pilgrimage site with historical importance."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDD9hhUpGtSQrX2AkVEygXp5j0dxM7MukkFQ&s"
            title="Maluti Temples"
            location="A group of over 70 terracotta temples built in the 17th century, representing the cultural heritage of Jharkhand."
            />
        </div>
        <h1 className='sideheadings'>Travel Tips</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Best Time to Visit"
            location="Plan your trip between October and March for comfortable weather and outdoor activities."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Trekking Gear"
            location="If visiting places like Netarhat or Betla National Park, carry sturdy shoes and trekking essentials."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Health Precautions"
            location="Carry mosquito repellent and basic medical supplies when traveling to rural or forested areas."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Local Transport"
            location="Use local cabs or auto-rickshaws for short distances and ensure safety at night."
            />
        </div>
    </div>
)
}
export default Jharkhand;