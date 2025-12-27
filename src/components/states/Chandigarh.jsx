import Hover from  '../hover/Hover'
import Hover1 from  '../hover/Hover1'
import Hover2 from  '../hover/Hover2'
import Hover3 from '../hover/Hover3'
import '../states/State.css'
function Chandigarh() {
  return(
    <div>
        <a href='https://chandigarhtourism.gov.in/'><h1 className='heading'>Chandigarh</h1></a>
        <h2 className='capital'>Capital: Chandigarh</h2>
        <h1 className='sideheadings'>Places To Visit</h1>
        <div className='Places'>
            <Hover
            imageSrc="data:image/jpeg;base64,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"
            title="Open Hand Monument"
            location="Chandigarh"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-chandigarh-india?search=200-64988;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/place/Open+Hand+Monument/@30.7590113,76.8048208,17z/data=!3m1!4b1!4m6!3m5!1s0x390fed67e5b2d2c7:0x4669fbf8dbbdb0c!8m2!3d30.7590113!4d76.8074011!16s%2Fm%2F0j855sh?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7mBYIOY3iHtRZPUc4rUwwm_wOyFrifo0DTA&s"
            title="Cactus Garden"
            location="Panchkula"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-chandigarh-india?search=200-64988;dr-20241008-20241009"
            locateUrl= "https://www.google.com/search?q=Cactus+Garden&sca_esv=52c5d4c891ee706e&sca_upv=1&biw=1707&bih=940&udm=2&sxsrf=ADLYWIKAmgAnx8KYudvNi961gFbnaF9zhQ%3A1727196249675&ei=WezyZv_tKISK4-EPufzKaQ&ved=0ahUKEwi__qy3g9yIAxUExTgGHTm-Mg0Q4dUDCBA&uact=5&oq=Cactus+Garden&gs_lp=Egxnd3Mtd2l6LXNlcnAiDUNhY3R1cyBHYXJkZW4yBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAESOkEUPUCWPUCcAF4AJABAJgBZKABZKoBAzAuMbgBA8gBAPgBAfgBApgCAqACoAGoAgrCAgcQIxgnGOoCmAMmkgcDMS4xoAeABQ&sclient=gws-wiz-serp#vhid=4g-GcIAUWmC_CM&vssid=mosaic"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMSOv-YjMP9ZF5een6YdL31M0RHE0fds0h8Q&s"
            title="Iskcon Temple"
            location="Chandigarh"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-chandigarh-india?search=200-64988;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/place/ISKCON+Temple+Chandigarh/@30.7343643,76.6851318,13z/data=!4m10!1m2!2m1!1sIskcon+Temple!3m6!1s0x390fedb930d54b39:0x7fb1eb2df7b11280!8m2!3d30.7343643!4d76.7613495!15sCg1Jc2tjb24gVGVtcGxlIgOIAQFaDyINaXNrY29uIHRlbXBsZZIBDGhpbmR1X3RlbXBsZeABAA!16s%2Fg%2F1w15xtxj?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbYi6OccoidhriKjQJrQdn9Ldw6UapyuyS4A&s"
            title="Sardar Patel Planetarium"
            location="Chandigarh"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-chandigarh-india?search=200-64988;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/place/Sardar+Patel+Planetarium/@22.3093809,73.1868117,17z/data=!3m1!4b1!4m6!3m5!1s0x395fcf5196880431:0x4f8db44da3e65a!8m2!3d22.3093809!4d73.189392!16s%2Fg%2F1tcyvtyz?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Culture and Tradition</h1>
        <div className='CultureTradition'>
            <Hover3
            imageSrc="https://www.gosahin.com/go/p/e/t/1541273563_Giddha-Dance3.jpg"
            title="Gidda"
            location="Gidda is a lively traditional dance performed by women, celebrating harvest and festivals."
            locateUrl='https://www.youtube.com/watch?v=Jbn0UkN_J8w'
            />
            <Hover1
            imageSrc="https://soojidaara.in/cdn/shop/articles/Phulkari_Silk_Saree_Punjab-776794.jpg?v=1744570450"
            title="Phulkari"
            location="Women wear Phulkari, an embroidered shawl, while men typically dress in Kurta-Pajama, showcasing vibrant Punjabi culture."
            />
            <Hover1
            imageSrc="https://peachmode.com/cdn/shop/articles/the-baisakhi-sprit-colors-and-traditions-peachmode.jpg?v=1668999029"
            title="Baisakhi"
            location="Baisakhi is a major festival in Chandigarh, marking the harvest season with music, dance, and community celebrations."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsRhqlDh-tgchPzvSZuscmnfNndcUPIuBe3w&s"
            title="Bhangra"
            location="Bhangra music, characterized by the Dhol drum, is popular in Chandigarh, often played during celebrations and festivals."
            />
        </div>
        <h1 className='sideheadings'>Cuisine</h1>
        <div className='Cuisine'>
            <Hover1
            imageSrc="https://media.vogue.in/wp-content/uploads/2020/08/chole-bhature-recipe.jpg"
            title="Chole Bhature"
            location="A famous North Indian dish consisting of spicy chickpeas served with deep-fried bread, often enjoyed for breakfast or lunch."
            />
            <Hover1
            imageSrc="https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka.jpg"
            title="Paneer Tikka"
            location="Grilled chunks of marinated paneer served with mint chutney, a popular appetizer in Punjabi cuisine."
            />
            <Hover1
            imageSrc="https://images.immediate.co.uk/production/volatile/sites/30/2021/02/butter-chicken-ac2ff98.jpg?quality=90&resize=440,400"
            title="Butter Chicken"
            location="A rich and creamy chicken dish cooked in a spiced tomato gravy, typically enjoyed with naan or rice."
            />
            <Hover1
            imageSrc="data:image/jpeg;base64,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"
            title="Lassi"
            location="A traditional yogurt-based drink, often sweetened and flavored with fruits like mango or served plain, it's a refreshing beverage."
            />
        </div>
        <h1 className='sideheadings'>Wild Life and Nature</h1>
        <div className='WildLife'>
            <Hover2
            imageSrc="https://www.gardendesign.com/pictures/images/900x705Max/site_3/rock-garden-with-waterfall-boulder-waterfall-garden-design_15635.jpg"
            title="Rock Garden"
            locateUrl = "https://www.google.com/maps/place/Rock+Garden+of+Chandigarh,+Sector+1,+Chandigarh,+160001/@30.7524073,76.8042874,16z/data=!3m1!4b1!4m6!3m5!1s0x390fed4412bbdd1d:0x6393c6d798b93aa5!8m2!3d30.752535!4d76.8101038!16s%2Fm%2F03c5lcd?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Chandigarh_Lake.jpg/640px-Chandigarh_Lake.jpg"
            title="Sukhna Lake"
            locateUrl="https://www.google.com/maps/place/Sukhna+Lake/@30.7420751,76.8162969,16z/data=!3m1!4b1!4m6!3m5!1s0x390fed34138d9147:0x8a7a0db7c410d5a2!8m2!3d30.7421379!4d76.8187557!16zL20vMDd6ZmM3?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6-wscabSc9MyoAK8-i4bM19ptEGwbCnSN6Q&s"
            title="Chandigarh Rose Garden"
            locateUrl= "https://www.google.com/maps/place/Zakir+Hussain+Rose+Garden/@30.7470353,76.7447722,14z/data=!4m10!1m2!2m1!1sChandigarh+Rose+Garden!3m6!1s0x390fed75a40e50af:0x759386048e0b7188!8m2!3d30.7470353!4d76.782881!15sChZDaGFuZGlnYXJoIFJvc2UgR2FyZGVuWhgiFmNoYW5kaWdhcmggcm9zZSBnYXJkZW6SAQZnYXJkZW7gAQA!16s%2Fm%2F04ycl9c?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://static.toiimg.com/photo/62455883.cms"
            title="Pinjore Gardens"
            locateUrl="https://www.google.com/maps/place/Yadavindra+Gardens,+Pinjore/@30.7940877,76.9121306,17z/data=!3m1!4b1!4m6!3m5!1s0x390f8de4809c1367:0x5c308e40a569876c!8m2!3d30.7940877!4d76.9147109!16zL20vMGN3Z3Nk?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Shopping Destinations</h1>
        <div className='Shopping'>
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1ngwBJiTulqOoBtPmATk6bILWTn-V14uqBw&s"
            title="Elante Mall"
            locateUrl="https://www.google.com/maps/place/Elante+Mall,+Industrial+Area+Phase+I,+Chandigarh,+160002/@30.7061228,76.7983762,17z/data=!3m1!4b1!4m6!3m5!1s0x390fece98c02452b:0xf3c99c507c9226eb!8m2!3d30.7061228!4d76.8009565!16s%2Fm%2F0115k6tv?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpKPUIjtP-9qhw02k2x7fJNGlWQju9CcI5dA&s"
            title="Sector 17 Plaza"
            locateUrl="https://www.google.com/maps/place/Sector+17+Plaza/@30.7405485,76.7794933,17z/data=!3m1!4b1!4m6!3m5!1s0x390fed20425e8d37:0x52615a6d1750033a!8m2!3d30.7405485!4d76.7820736!16s%2Fg%2F11fsnqs58f?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR71jlt2J9REbU3klhSNnvMKaP5W4eUoGbSSQ&s"
            title="Panjab University Campus"
            locateUrl="https://www.google.com/maps/search/Panjab+University+Campus/@30.7581056,76.756387,15z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Zirakpur.jpg/1200px-Zirakpur.jpg"
            title="Zirakpur"
            locateUrl="https://www.google.com/maps/place/Zirakpur,+Punjab/@30.6586373,76.8037462,14z/data=!3m1!4b1!4m6!3m5!1s0x390feb365ab1fd83:0x4bd8ef389a18e7cc!8m2!3d30.6425496!4d76.8173359!16zL20vMGY2cjIw?entry=ttu&g_ep=EgoyMDI0MDkxOC4xIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Historical Significance</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqtsmbb7zZLjTmp6R3ak39DbDCbXOvyd9TVQ&s"
            title="Rock Garden"
            location="A unique garden created from industrial and home waste, showcasing artistic sculptures and a remarkable landscape."
            />
            <Hover1
            imageSrc="https://images.hindustantimes.com/rf/image_size_960x540/HT/p2/2020/03/02/Pictures/chandigarh-february-february-chandigarh-weather-visitors-enjoying_b12974dc-5ca4-11ea-be04-6cf974e2d9f7.jpg"
            title="Sukhna Lake"
            location="An artificial reservoir that offers recreational activities and scenic views, surrounded by gardens and walking paths."
            />
            <Hover1
            imageSrc="https://chandigarhtourism.in/images//tourist-places/chandigarh-capitol-complex/chandigarh-capitol-complex-india-tourism-photo-gallery.jpg"
            title="Capitol Complex"
            location="A UNESCO World Heritage Site featuring impressive government buildings designed by architect Le Corbusier, including the High Court and Assembly."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHPcS8HNbpVqBrPKj2eZ7Jjkhywt7PhuYEDg&s"
            title="Punjab University"
            location="An institution known for its iconic architecture, contributing significantly to the region's cultural landscape."
            />
        </div>
        <h1 className='sideheadings'>Travel Tips</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Weather"
            location="The best time to visit is from October to March when the weather is pleasant. Summers can be extremely hot."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Transport"
            location="Chandigarh has a well-planned public transport system, and autos and cabs are easily available. Renting a car is also a good option for exploring nearby areas."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Accommodation"
            location="Book your stay in advance, especially during peak tourist seasons, as Chandigarh is a popular stopover."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Cleanliness"
            location="Chandigarh is known for being one of the cleanest cities in India. Respect the city's cleanliness by disposing of waste properly."
            />
        </div>
    </div>
)
}
export default Chandigarh;