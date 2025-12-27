import Hover from  '../hover/Hover'
import Hover1 from  '../hover/Hover1'
import Hover2 from  '../hover/Hover2'
import Hover3 from '../hover/Hover3'
import '../states/State.css'
function Haryana() {
  return(
    <div>
        <a href='https://haryanatourism.gov.in/'><h1 className='heading'>Haryana</h1></a>
        <h2 className='capital'>Capital: Chandigarh</h2>
        <h1 className='sideheadings'>Places To Visit</h1>
        <div className='Places'>
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAs4upMwxEUQOzpUUv-4fQVeCscWWc-mNwGg&s"
            title="Pinjore Gardens"
            location="Panchkula"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-panchkula-india?search=200-424238;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/place/Yadavindra+Gardens,+Pinjore/@30.7940877,76.9121306,17z/data=!3m1!4b1!4m6!3m5!1s0x390f8de4809c1367:0x5c308e40a569876c!8m2!3d30.7940877!4d76.9147109!16zL20vMGN3Z3Nk?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://static.toiimg.com/photo/68271442.cms"
            title="Feroz Shah’s Palace and Fort"
            location="Hisar"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-haryana-india?search=200-64934;dr-20241008-20241009"
            locateUrl= "https://www.google.com/maps/place/Firoz+Shah+Palace+Complex/@29.1666014,75.717997,17z/data=!3m1!4b1!4m6!3m5!1s0x391232d1f2803761:0x6bc95b333a5b7d36!8m2!3d29.1666014!4d75.7205773!16s%2Fm%2F0jwxjhf?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQORTLHniNxwtS4xfgFziI5G1-5Tcfb4ycQLA&s"
            title="Jyotisar"
            location="Kurukshetra"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-kurukshetra-india?search=200-424242;dr-20241008-20241009"
            locateUrl="https://www.google.com/maps/place/Jyotisar,+Josar,+Haryana+136119/@29.9622244,76.7646243,16z/data=!3m1!4b1!4m6!3m5!1s0x390e3925185ef7d3:0x68255f700d296a8!8m2!3d29.9615995!4d76.7697201!16zL20vMGZ2OXR2?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdVBcvKODrNcUniMbUPAhEdHFM2-1HKMgGuw&s"
            title="Tilyar Lake"
            location="Rohtak"
            bookUrl="https://www.trivago.in/en-IN/lm/hotels-rohtak-india?search=200-424244;dr-20241008-20241009"
            locateUrl="https://google.com/maps/place/Tilyar+Lake/@28.8813926,76.6341964,17z/data=!3m1!4b1!4m6!3m5!1s0x390d84d3f5616033:0x448dc8f765e1002c!8m2!3d28.8802386!4d76.6358562!16s%2Fm%2F047rj19?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Culture and Tradition</h1>
        <div className='CultureTradition'>
            <Hover3
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnkvFr4VhcW1NWrF4n1b7xDWh7yCSsMUK1-A&s"
            title="Ghoomar"
            location="A traditional folk dance performed by women during festivals and celebrations."
            locateUrl='https://www.youtube.com/watch?v=7jg_X01RMCQ'
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc0w4KE2yuPerJbgHvKIKVzoWIFjm106u7Xw&s"
            title="Dhoti-Kurta and Gagra Choli"
            location="Men wear Dhoti-Kurta and women adorn Ghagra-Choli, often accompanied by a dupatta."
            />
            <Hover1
            imageSrc="https://utsav.gov.in/public/uploads/event_cover_image/event_602/16595155611269959693.jpg"
            title="Lohri"
            location="A popular harvest festival celebrated with bonfires, dance, and Punjabi folk songs."
            />
            <Hover1
            imageSrc="https://aws-static.iicdelhi.in/styles/custom/s3/2023-08/12%20AUG.jpg?itok=BFXCP9Fg"
            title="Ragini"
            location="A genre of folk music featuring poetic verses and vibrant melodies in rural Haryana."
            />
        </div>
        <h1 className='sideheadings'>Cuisine</h1>
        <div className='Cuisine'>
            <Hover1
            imageSrc="https://smithakalluraya.com/wp-content/uploads/2021/04/pearl-millet-khichdi.jpg"
            title="Bajra Khichdi"
            location="A traditional porridge made from pearl millet and lentils."
            />
            <Hover1
            imageSrc="https://themagicsaucepan.com/wp-content/uploads/2018/04/20180405-Besan-masala-ki-roti-0953.jpg"
            title="Besan Masala Roti"
            location="A spiced chickpea flour flatbread, often eaten with butter or yogurt."
            />
            <Hover1
            imageSrc="data:image/jpeg;base64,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"
            title="Hara Dhania Cholia"
            location="Fresh green chickpeas cooked with spices and cilantro."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYr2YKXxBYCUgE1sRgoVJhJYjQookUVTC1LA&s"
            title="Methi Gajar"
            location="A flavorful dish of fenugreek leaves and carrots cooked with spices."
            />
        </div>
        <h1 className='sideheadings'>Wild Life and Nature</h1>
        <div className='WildLife'>
            <Hover2
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/5/58/Sultanpur_Bird_Sanctuary%2C_Gurgaon.jpg"
            title="Sultanpur National Park"
            locateUrl ="https://www.google.com/maps/place/Sultanpur+National+Park/@28.4612567,76.8877887,17z/data=!3m1!4b1!4m6!3m5!1s0x390d14485a1cd6e5:0xbf5526199036b949!8m2!3d28.4612567!4d76.890369!16zL20vMDhfcV9t?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://www.holidify.com/images/cmsuploads/compressed/Elephas_maximus_(Bandipur)_20181129125714.jpg"
            title="Kalesar National Park"
            locateUrl="https://www.google.com/maps/place/Kalesar+National+Park/@30.3574679,77.5708245,17z/data=!3m1!4b1!4m6!3m5!1s0x390f18d5e31a50b5:0xe17a1c8765910629!8m2!3d30.3574679!4d77.5734048!16zL20vMDhfdmJs?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9T_AMtrQyix6rm_Mr5EVO7pp0N0ZLvJ6e8A&s"
            title="Bhindawas Wildlife Sanctuary"
            locateUrl= "https://www.google.com/maps/place/Bhindawas+Wildlife+Sanctuary/@28.5326392,76.5489274,17z/data=!4m10!1m2!2m1!1sBhindawas+Wildlife+Sanctuary!3m6!1s0x390d649faec60bcd:0x666a8f99635a24b!8m2!3d28.5328531!4d76.5513023!15sChxCaGluZGF3YXMgV2lsZGxpZmUgU2FuY3R1YXJ5kgENd2lsZGxpZmVfcGFya-ABAA!16s%2Fm%2F0108dmvj?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://www.holidify.com/images/cmsuploads/compressed/m1_20170821200241.PNG"
            title="Morni Hills"
            locateUrl="https://www.google.com/maps/place/Morni,+Haryana+134205/@30.6876383,77.0867917,18z/data=!3m1!4b1!4m6!3m5!1s0x390f99592e0f6a2f:0xcf7c223132be50ac!8m2!3d30.6872672!4d77.0877437!16zL20vMGdreTMw?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Shopping Destinations</h1>
        <div className='Shopping'>
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6CulCIT29D9xyJryyX5DgN3UrUQw-xf2ysQ&s"
            title="Ambience Mall"
            locateUrl="https://www.google.com/maps/place/AMBIENCE+MALL,+GURUGRAM/@28.505504,77.0933757,17z/data=!3m2!4b1!5s0x390d194e9e7230ed:0x2ee084f3cee68204!4m6!3m5!1s0x390d1938456789c7:0x45a757aa37e73026!8m2!3d28.505504!4d77.095956!16s%2Fg%2F11c1ndmxzt?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRze_oR49_03KWcsPtXuMF5EPgIBVZ959Ntlg&s"
            title="Sector 17 Market"
            locateUrl="https://www.google.com/maps/place/Sector+17+Market/@30.7396872,76.7800648,17z/data=!4m10!1m2!2m1!1sSector+17+Market!3m6!1s0x390fed0a5368ec41:0x3ec290bb40ea49d4!8m2!3d30.739471!4d76.7825333!15sChBTZWN0b3IgMTcgTWFya2V0WhIiEHNlY3RvciAxNyBtYXJrZXSSAQZtYXJrZXTgAQA!16s%2Fg%2F11c31xm993?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGLsIRtLUY9gSBymEmNOS6aYj978oLSuaBjA&s"
            title="MGF Metropolitan Mall"
            locateUrl="https://www.google.com/maps/place/MGF+Metropolitan+Mall/@28.4797399,77.0785988,17z/data=!4m10!1m2!2m1!1sMGF+Metropolitan+Mall!3m6!1s0x390d19114511ba3f:0x37594f46913176fb!8m2!3d28.4809085!4d77.0802798!15sChVNR0YgTWV0cm9wb2xpdGFuIE1hbGwiA4gBAVoXIhVtZ2YgbWV0cm9wb2xpdGFuIG1hbGySAQ9zaG9wcGluZ19jZW50ZXLgAQA!16s%2Fg%2F11h18kmf_j?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
            <Hover2
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcNswZBWzjpV77WnccThkfjBNjpGnAetNDeg&s"
            title="Sadar Bazaar"
            locateUrl="https://www.google.com/maps/place/Sadar+Bazar,+Roshan+Pura,+Gurugram,+Haryana+122022/@28.4606369,77.0269493,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1836a755a33d:0xce2aec775002bd92!8m2!3d28.4612568!4d77.0298192!16s%2Fg%2F1ptwc5vzp?entry=ttu&g_ep=EgoyMDI0MDkyNS4wIKXMDSoASAFQAw%3D%3D"
            />
        </div>
        <h1 className='sideheadings'>Historical Significance</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://upload.wikimedia.org/wikipedia/commons/6/69/Hitopadesha.jpg"
            title="Kurukshetra"
            location="The site of the epic Mahabharata battle and a prominent pilgrimage destination."
            />
            <Hover1
            imageSrc="https://www.seawatersports.com/images/places/panipat.png"
            title="Panipat"
            location="Known for three major historical battles that shaped Indian history."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmtJ6U0h8gX9Pq7dOJ8zb8ctHEqd7tU5yYaA&s"
            title="Brahma Sarovar"
            location="An ancient water tank in Kurukshetra, believed to have been created by Lord Brahma."
            />
            <Hover1
            imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShXvr2WeYMoH0kZv3-FeCsCoDJWeu3op1ofQ&s"
            title="Feroz Shah's Palace"
            location="Built by Feroz Shah Tughlaq in Hisar, showcasing Indo-Islamic architecture."
            />
        </div>
        <h1 className='sideheadings'>Travel Tips</h1>
        <div className='Historical'>
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Best Time to Visit"
            location="October to March is ideal for pleasant weather."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Carry Cash"
            location="Smaller towns may not have widespread card acceptance."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Respect Local Culture"
            location="Dress modestly and follow local customs, especially in rural areas."
            />
            <Hover1
            imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
            title = "Stay Hydrated"
            location="The weather can get quite hot in summers, so carry water."
            />
        </div>
    </div>
)
}
export default Haryana;