import Hover from  '../hover/Hover'
import Hover1 from  '../hover/Hover1'
import Hover2 from  '../hover/Hover2'
import Hover3 from '../hover/Hover3'
import '../states/State.css'
function WestBengal()
{
    return(
        <div>
            <a href='https://wbtourism.gov.in/'><h1 className='heading'>West Bengal</h1></a>
            <h2 className='capital'>Capital: Kolkata</h2>
            <h1 className='sideheadings'>Places To Visit</h1>
            <div className='Places'>
                <Hover
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTL9hWa91QYP1ozUZryLH_a-ODag_2loEDQqQ&s"
                title="Darjeeling"
                location="Darjeeling"
                bookUrl="https://www.trivago.in/en-IN/lm/hotels-darjeeling-india?search=200-80950;dr-20240907-20240908"
                locateUrl="https://www.google.com/maps/place/Darjeeling,+West+Bengal/@27.0331889,88.2233897,13z/data=!3m1!4b1!4m6!3m5!1s0x39e42e654cf501bb:0x4175555979d4702a!8m2!3d27.0416208!4d88.2664124!16zL20vMDE5amxx?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover
                imageSrc="data:image/webp;base64,UklGRn4SAABXRUJQVlA4IHISAADwcgCdASp+AQ4BPp1MnUulpCylJrUZUZATiWduc/JbP8O9dV/Brk3+f4hRZaoAK7PEmQb6RDlW9Q6ofk/7SlbzcLhIv5fYb+ye/Vu8WQOJb/XZ5+0vABRROfBorL+/xqPZmg//fTv+9f/gPxkHR2xjHS3yjHH+UayFNBBkgPS+oI4aMy6Xzfx8zg6TQreP8suEMzNaWW8JQhwzW9fyk1vl5NuLlQj8bSa5WnxB3SKVLxdRJlKK9th15VCwtTxjGM5jrWJtorPhfAqo3RV8375X9lnF/+8sTnObVoP6irdDhCEIn9qNBZ0dwEgx7hAlto51OrMFcjJ++9OvIeMAL+6+wnx75E9qimMXmM4RnPgwwa7a8kcDjGbPYY4zr1bu3k8Rh49y2z5RHN1b/+85VK3qTE1win513V+OUJ/MS0Qa35RBw98pFv+12bC16/FWQokwTbkDq91QN5T9XwwCANIFIrkPXFvE/i+RaUuU+lAQ6vPwZcfyjjHUugVEPrsmvWy9u/gbpK+7mIZQyjI/61Csh+KezSmn6uZ/7MbUPa6JO4YPIKh2MLWXDgURIciIYA2PtgVkx8o67sOFdNwQgY4Ujpi3iGPANk2wUQ1huUqdQBLrDaBbvi9Rh+j4Yb43/g3OOKkrSfw5JDStrUvQBm+tnKcb7RC/Vf9QrNu68RMhHZWtEBM9lwXsTNitKP//+FR/U9D8B2AeFkU8AKoiSM25YrMaPjy9+0G6EbeqdkbT0ftQiesFCt3G3nMI9+ai5QXYspxqnZP6PXhA7WojekNrEnjjm/Zdap4p0qsNCK+6Gw6csUVhrXkvlPDTogLeYEpifXSJ+SbwKw07p0N3Mz+8Y5R/y5ZvEHrSIo8m2UuhQdsyjrb7mlnu8m6mWUcKWYHYAOcyxacJBrN5UI4bDG8rG2fL3Jkn9Pb6fJhnd5MpixF/N29kwXnnviBlzwuv9hrPPRmtUK+kLuCvesHrrH+qFx5/W8odDdBxvN8FyChQmPIESeX1WnOI+OloM7b2UzxrAsaeYQFTt+URZJ5p55XmGNxwKwyfXywJFL9Vg5r6vMTOa0aVT4VeqRZ9bCZSAwnRxsMpQZqxYI2Xtiv7phdMjkBOYiJhfVJYX7GrfF5Y7ecZPOSqWY9P1gqp8IHdCqyh1+E/AYGEpwz7rY9+mC24chtvHQI8sYS5mYEAVMi3RXBE9pwN+NyX8OxKsWnuidBFIH1ObQ7GvZknkFvnA/dAAP7u9GD9hwK7sM6szSxDC9izpxZIdkhkPq5WRaUfkd7I6iHbEhxfs+nMphYgXmCU1ABRpOWOCNNovFq6ZomwCuD2DPKGrRjTLrm8YOH7M1ASaDaacTZSkMsauOj7Fw9Qw26lZyIbXDVGNA5zEF86IZKLf04kO4UuD1IPksCFkRxV8eeRyvdneWeT5CFyUY9CuDmCIxYgqgACrjN3J0AEO3pdULR8tZrEgZ9AENy+Mxx4zrG2EJmDoi8M49nd1qw5k09xJa6jmDg133WZ5iMMN8efb5BjtBDGLY6mPzs2wroFcW2OoYkF8yQNV3nqMvrlKfh2fTnEZ2cVA3B+KKyI0Uw78OOMF95EEUps+tUhrlGdkkh9E6jI29fubFVO/cNhOXu0AaIyQ4veLgcwFLCmTJzg8sdvzXleFX6Nw6hb9T8UZc40kdUkTIfVrgieiHqaF1aB4sEWBU4WCBpWPlLIcBXArrqTDF/4dGOJRQ3ic+F+y1AoJr+c/4xgdpYmpUdAjRJpyn3Nz46w42gD04dSoCcFgGusCCpekll1j3/Wl/8W6m97FUKHcS/jGvtI4zSfm5zJiEf20M1AxRTe8P8Yp2SMrK3ye68wlWBjkBr4zD/qKd/qgthppbG+84F6G2FZnSLHz8EUqEyYbHol1Ma6hXEGWqfyDCPjpWtaJv7eUj5FyGLrc/A6nVzbQd4u9yBjQiyeZR0jB0yTG4nY1q/tbhBTa4c5IKomw3ccncAmjQCDbsCf0BujdfUAzI9onh/Y+TRA/HSXnAeo16KblxuO2bwYP//JKlZmP9g3cTxGTUb7WcxzgDAt3yX+lQN5pcLXB4V90alhUVrROxHYvThd2Y2i9Y6LYRX6uGXaDNMNhoDxdBkmKks/4Z44C4TtPFPUshn0WTztZzeb/ZIG2JFqzSOOvi97yPapNTvU5uaggcr2eRSmdTvx1Ley21DwRLkQ8Q4NgZQNinLHLgds1dOhfFRyj9qbyuQ8n7dHoz/bl0ikGlWJfsmxc7AAl769SBhyKZxvYfwJzTIwwedXSCfaylXo0adfqxWhfDxAa4ya0XtEE4XyUyTMiOhj9XlpBy9vhW5EoLk7buVa59sTXhAi4jusCgGaWwJRHCYuCHs3BK978v8eCtQjB13onQzQ9AFq1++kuDtJ7kyedu+CGmIxFz+jzcSulDEdnCLuJ1iEOYN0HJUb3voEZKiM4ZbF3vRyWtyWY8laIW6AvME8LQiHaaRkN6mpl7/STmTySZEJqtxQKvwDjDBmyl4i0vAAGc5k4t/oVs+o7+pORXAr9pglnAg1M9YFfNIaADo3sBA4vekvUjJJBPg42ucgvcxX5YrbNIZ8aBU3mBW9oGDtSSY8yB/GyNNm3gTtJHYzBQGHQILC0BmiBxYqaaHkDgWYe8rWs4Rdqh1f4hdZfigpj9yNXGcP630H5vE/+g7ol2SKclYU0atc0VP0fdFCFPrZkJjgFgxhJPI6jhf8gWlbtPyKiBNFEb9hZip7a517esgKdCjziPBNaZO3+U/OIxSiH0Z9Rby3HPWIch9A7rhyuT8Xg0PS4UpyHML/UtOOK1NdzfWd9PbgBlm77cv7DHEPzk48wbEjbUhPW3BYEEGVLX5tDvsRJV/23/8WzC93QyheOL93JgpR635qBa14AtmxsOCXpF97NH7vAdGnRug94gzljH0Z94OGm+tVtttfki4as1nuWHakzlJIQWbkC+AekhU+qg7z99M74InESgtPtMDzu4NxBspIx3sAZLJVDFYf2KUbqo1GaZoQWK31cxP3ipuoQqabnLuCqY3fXcgD+fU2cMlFm/Cg3scSt0K87clguwx6P2DRipWQu/sTmdq9zNbcj9ZY2IX4kvHv2hd/SKH9dqJZDDTIxq/DObhLx2EGNPEe/xkuKQ+GgyPrjTDTcNi31w07EH1AtfEJ6axLTRpFGcfIGVUTIXxx2ofZfUiBoFu/89Sdaqj8zsAr80Of2OkKc3X0qE9KI0cbyNbPtecgIhgucb16Y+Zsd9pEzyWt8f/SJFRM5bgDIHlstm4GXRQa6ZG/OWIyivJpsK3Yt92My+Ok6URFuDQh6xJU9tbQVVTDot4X2fLTGI2J9OsmbTlanCA/0SbMg9nDPIXU5MZP9yJDZSX6IxRNSGByDkwzORxcYRLzx/CJEUdSZZADtf6sfnW/MDBZnjpiYm922J27RsWmyR+1LyoULuS514Q0PJB03zBM8Jb0TiQkanNbns0v9+bd3SfzQr6LYd367Om9dshvZyvUVVwsDFoU3mr/LM4TdcViI0vyRlwA/CiQyIrOUUktFwKjDgB8z2Oifc2UrTKkOeYxhYTsStn+H09vo2GePUjtjhlXJktmS+3978l6as5nBQJnesEuaDpwYcfDBTQLJ/Us7zH2ReibHP9sWys6yXmG+Kv0Rb1xAeonk3RbxAeDe+ZR1h2nR9/1qAUGHq9l/hdswaVdJDjVElidJXzfnPNOlWi2nPNzKK9zEQHHVh7ebT3fn0YFAV38EbQFIns5tI5muFX0RwMLqjUmgr63q3+6GMnuwRtenkUeabjDVHcBhM0OXeFsVjn6Ym8PVsrhGSkuQyQjqs2zVbRHx+XUqANgoNpGIFQxjGwDmxrCWviYbCPV3DMDMb5yksFtJSI9Hz5xWCvNv/7/uZlECtnstl2epf9umvvNNVm096Tguo5F3e9ex82pObuq67LO2FzNBLsdRieYtP8KlrTqI/A+AKN6B+qN61SqeknoKA0NTuBgIqkHQZrUzqa876H8IMj6e5l5z5ZV6w9G4HNHrIKinyYj2nmpxRiJGgL9x89gCnjE7F0OyRsH1brd+MTFdIsdxy4XJIil6TK6oY6kh+nKvPIc2TpL7+eg59EKb551dfV5GWx/yKTp8sn35J2yuiZjv6wj8WmuVmQMqO4WuBr8wiPhBQzgn4wH5VqlaaY+r4Y5mzpej2cXE1S9Nuzj3OYulp0Gv0yOmoCvEzwxO4n5K4JBgp2r82l640TNglQ5OsZLSYfOe/SF6auoxk3REjuCwgTWRtJSC61dfbhYTrGFGLctEEOs5ej2sErhSErsCN/SDika43WC8D1EmMYWy/pANoZPBa2qFMfDu/HtBPlxQv2A/pnVVZMtZ6EgN7qTn6gdDMYis/QVVXt0V/cAB5qHOhnj6VMtlzYFgTIbyFo1lsxJ9X3I7omCcpjot2YR8e3RvZzRyzC13yCTEtVuKykQPfiE2h+NCA1GzlPuH257rGshaaJTBlKHUhWwxs4Z8G0Mh2L1/CeFQDYpvkFX2t6x0obGHlgi0i9jyP14DZx6KmeoUTsSmItlJyFCMTYX2tuwz48qnNGd38b4WxA3U8O6ujN8cko6QF/YpZmDOgrifm8wzn1UboH+sXVmAF3feXywpVoFgrKv5+mTaZJSKiP2XW6nyh9g+7MkW307ZOcxdKkxrwF3FAcv6iyyjw5FEAwRU6mOMiDSMPqLvQk4WXStgG7jC2ycuDis4SxumjN9weRENvrLsis2BY5t4HR/76inXeOPy1iwl4qTg+uq13n3O5d7XZdSFYwcOXylYhocYPB/ZBfrAvm56GVIN+XhEJ/oWaYzbsaxD741OveN7URFm2hxxUawRh6MZjyYdZj6GIT9BiK46Nbu+IGxzlrS/+M4Pg0MwAqY+9LZTnqMYF06AYYQVF18+4E69V/zr6EbP0Z+Egwg6Em41khOLQ1JNKOAWiljz/RgmUmUTHOu1/kT4ZNDpHeSJJST/M2S434gn/3tQHaAVuutDTERi8sLO5QRTlzP/jpuqu8DltJLyr+OAA4LtuviMRJpnPKRAuQcFGtSIQ8g3ASauYfsgPkCCKlJyoklpT/BcG9BPXBkph4yj/f+9eNL57z73wtq72ClNCo9C47NQK9JDZXp2G2jwf2KBQM5tCLR+50s1UjdtE5Q/Ia/8Umnq0pNlzvwZSx/0irq4HDCItktNzeHkxA3aWoe7SxQYapJvuQmDuItMKNj1fTNP8FfsI94ugqrGqkTUTKhWysJX1ML+Bz8wAryqN2v55tsUXmnHFFQjA05tvOuPfY0gtmsIQZ6V4C9vEpukJ7hAUcdnS5GLKOv7X7uS8sO6wHCnAbvUOLH/KCTam/l/BOSFR+Rg9QdX8bbO5Xkoji4rliYvWy6Pxwl8VylGfGKKn3CEve/PqDE1UJInUZjjSVRdFAHAn5KjfoloiiRMO1qNKT5qrauf5O4HK4FJ44G3Xb6MJE1YdlRnOaF3MqS5uCzeGWSgf5Chk7ze33lX+S+U/lQhTgolLjUWo46KcIJMSqutmzh3iDAT48VhYUy8SWARJ26J/33N7iydxOF55BYHVfTfN8G6DPNS5jaljE94JiWwXn8OEWlZyN2bv3I1a2yEQBoSQHa3iSioGMvx2bJA6THUWrfJerwug291PqerKjI8AEjVzKFXInD7KWGR3rsDcvOuB3/bS8KuZSmAftxuU8MunUWS+OSft4BQstiTQ/qzAmzUJZIqZK7+XtqF5ViHcg0tGFOAG14Ucki7/6GX+ffqJME95JFhpWiHnCQu2oJHnGGCkkWGdDGzUs9YOKDDNQhAEqdGHFTrWiZPRhTqUaQQWotjnsgUiCg6B2mMaGvP0uxwZo0jAC2USm+FH/FLQsGAIHSODjruSTzIK7sqOyXpbP8p0XTjxz5wE3mpMMb2ezzeh/j0jftXR62N9Lg5At6P9RAHMJHJvrhjLEoUZQVjzz9QKUViRK1G0f+3rc7fbDl1a9QCjZaYzoIdwwB0mMSYtV1FG7LV3H3qNflMzz8PW3P1K3STc+7kTd6AfBRlLRb2HhWck4Ee41ROz3c6I/92LtCiNdjXx+XHgYNRxn2H65UKCmlO3CZOE1hkRBD78wlVOfZ3zKjr4Y56qvPWA9IxGRgOLVgKjaaJmukW7SduiBWdJzmCqrcH4CFslpQty2GXzQosbLIo5aWS1pZ8xk5EnoJgPU2CKIZqW+1dkxn9NkjX6faVFE4Y/Lugrtcqt+GLFOcjgEKRFci2qMMjR2HM17qXUDl4MM/8jqL7OBUQcl8OsHq7plMgAA="
                title="Digha"
                location="Digha"
                bookUrl="https://www.trivago.in/en-IN/lm/hotels-digha-india?search=200-421294;dr-20240907-20240908"
                locateUrl="https://www.google.com/maps/place/Digha,+West+Bengal/@21.6234904,87.5005342,15z/data=!3m1!4b1!4m6!3m5!1s0x3a1ccd46c454a84d:0xd166b9687aa01c59!8m2!3d21.6222179!4d87.5065627!16zL20vMGNieHI1?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover
                imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Shyam_Rai_Temple%2C_Bankura.JPG/220px-Shyam_Rai_Temple%2C_Bankura.JPG"
                title="Bankura"
                location="Bankura"
                bookUrl="https://www.trivago.in/en-IN/lm/hotels-bankura-india?search=200-424466;dr-20240907-20240908"
                locateUrl="https://www.google.com/maps/place/Bankura,+West+Bengal/@23.2291597,87.0424034,14z/data=!3m1!4b1!4m6!3m5!1s0x39f7a58c5fc2b411:0xfdbd0b45c0b4aa70!8m2!3d23.2312686!4d87.0783875!16zL20vMDk5MzBq?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover
                imageSrc="https://i0.wp.com/traveldreams.live/wp-content/uploads/2020/11/nandlal-3-1.jpg?resize=1300%2C867&ssl=1"
                title="Bishnupur"
                location="Bishnupur"
                bookUrl="https://www.trivago.in/en-IN/lm/hotel-bishnupur-bankura?search=100-5076744;dr-20240907-20240908"
                locateUrl="https://www.google.com/maps/place/Bishnupur,+West+Bengal+722122/@23.0694179,87.2919089,14z/data=!3m1!4b1!4m6!3m5!1s0x39f7916386ebfcf5:0xdac2e027aca2f2e6!8m2!3d23.067179!4d87.3214681!16zL20vMGJsOTQ0?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
            </div>
            <h1 className='sideheadings'>Culture and Tradition</h1>
            <div className='CultureTradition'>
                <Hover3
                imageSrc="https://www.solitarytraveller.com/wp-content/uploads/2020/06/chhau_dance_banner-min.jpg"
                title="Chhau"
                location="A traditional dance with masks and vigorous movements depicting mythological stories."
                locateUrl='https://www.youtube.com/watch?v=FbYoFGfhxDE'
                />
                <Hover1
                imageSrc="https://miro.medium.com/v2/resize:fit:750/0*lSaN5aWWRjuCHWBM.jpg"
                title="Sarees and Dhoti"
                location="Women typically wear sarees with intricate designs, and men wear dhotis or kurta-pajamas, often with a shawl."
                />
                <Hover1
                imageSrc="https://i.pinimg.com/736x/5c/59/4a/5c594afa577c8433640dc837e26162c4.jpg"
                title="Durga Puja"
                location="A major festival celebrated with elaborate decorations, idol processions, and cultural performances."
                />
                <Hover1
                imageSrc="https://dics.co/uploads/2023/05/1683868064Rabindranath-tagore-Exclusive-Interview.webp"
                title="Rabindra Sangeet"
                location="A genre by Rabindranath Tagore, known for its lyrical and melodious tunes."
                />
            </div>
            <h1 className='sideheadings'>Cuisine</h1>
            <div className='Cuisine'>
                <Hover1
                imageSrc="https://th.bing.com/th/id/OIP.4fmY-ZnULXwfqnBRgb6sywHaE8?w=281&h=187&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
                title="Macher Jhol"
                location="A traditional Bengali fish curry cooked with spices and vegetables."
                />
                <Hover1
                imageSrc="https://images.news18.com/ibnlive/uploads/2019/10/ras.jpg?impolicy=website&width=640&height=480"
                title="Rosogolla"
                location="A popular Bengali sweet made from soft cheese balls soaked in sugar syrup."
                />
                <Hover1
                imageSrc="https://www.licious.in/blog/wp-content/uploads/2023/01/Shutterstock_1916557661.jpg"
                title="Chingri Malai Curry"
                location="A creamy prawn curry made with coconut milk and spices."
                />
                <Hover1
                imageSrc="https://i0.wp.com/pikturenama.com/wp-content/uploads/2020/10/Low-res-Sosrshe-Ilish-8.jpg?fit=1200%2C800&ssl=1"
                title="Shorshe Ilish"
                location="Hilsa fish cooked in a mustard seed paste, a staple of Bengali cuisine."
                /> 
            </div>
            <h1 className='sideheadings'>Wild Life and Nature</h1>
            <div className='WildLife'>
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLU-9P8XZQTxDLhdkrfjIOBYuXyuOaxAHNFA&s"
                title="Sundarbans National Park"
                locateUrl ="https://www.google.com/maps/place/Sundarban+National+Park+(West+Bengal)/@21.8842354,88.8827962,17z/data=!3m1!4b1!4m6!3m5!1s0x3a018264f05cd269:0xe99cba5218a4be78!8m2!3d21.8842354!4d88.8853765!16zL20vMDRqOWo4?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuW0E2nRCtAD5k-JGhujH-ASV_N1-GbVl21Q&s"
                title="Buxa Tiger Reserve"
                locateUrl="https://www.google.com/maps/place/Buxa+Tiger+Reserve/@26.6170366,89.452043,13z/data=!4m10!1m2!2m1!1sBuxa+Tiger+Reserve!3m6!1s0x39e24f7f1278a6bd:0xeb96d0ba8a85ab85!8m2!3d26.6170366!4d89.5282607!15sChJCdXhhIFRpZ2VyIFJlc2VydmVaFCISYnV4YSB0aWdlciByZXNlcnZlkgENbmF0aW9uYWxfcGFya-ABAA!16zL20vMDhfcTFw?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQja0gu7m-QI4Ao0Zdp_i1dwLe6tBf1RZqwxg&s"
                title="Mahananda Wildlife Sanctuary"
                locateUrl="https://www.google.com/maps/place/Mahananda+Wildlife+Sanctuary/@26.7961932,88.3604273,17z/data=!3m1!4b1!4m6!3m5!1s0x39e4166120d4ec81:0xe9d73a15eda16b92!8m2!3d26.7961932!4d88.3630076!16zL20vMDN5eWR6?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-eDPUVEH5awf-tYu015BdCT1kDBytjJhPwA&s"
                title="Gorumara National Park"
                locateUrl="https://www.google.com/maps/place/Gorumara+National+Park/@26.7563574,88.794899,17z/data=!3m1!4b1!4m6!3m5!1s0x39e38a8bbaa4cbbf:0xf1b23dd6802101f0!8m2!3d26.7563574!4d88.7974793!16zL20vMDh5OTh4?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
            </div>
            <h1 className='sideheadings'>Shopping Destinations</h1>
            <div className='Shopping'>
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIlDrYdTffJzCV6Tu7TMqt11cNOw9OTJrrEg&s"
                title="South City Mall"
                locateUrl="https://www.google.com/maps/place/South+City+Mall/@22.5016616,88.3589205,17z/data=!3m2!4b1!5s0x3a0270d8dd65ff0d:0x3057997f3f8ab57d!4m6!3m5!1s0x3a0270d861b6d22b:0xee3d107a198d3cdf!8m2!3d22.5016616!4d88.3615008!16s%2Fm%2F0j27_61?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://s.rpsg.in/image/s/0/b/72/73/top-bannner_1587925466.jpg"
                title="Quest Mall"
                locateUrl="https://www.google.com/maps/place/Quest+Mall/@22.5389519,88.3631735,17z/data=!3m1!4b1!4m6!3m5!1s0x3a0276dfad4bf901:0xfbbe370e3a5a4dc8!8m2!3d22.5389519!4d88.3657538!16s%2Fm%2F0xnmc9r?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://upload.wikimedia.org/wikipedia/commons/3/37/New_Market%2C_Kolkata%2C_2011.jpg"
                title="New Market"
                locateUrl="https://www.google.com/maps/place/New+Market+Area,+Dharmatala,+Taltala,+Kolkata,+West+Bengal/@22.5601293,88.3501783,17z/data=!3m1!4b1!4m6!3m5!1s0x3a02770899544e4f:0xdef16b60f9ac451d!8m2!3d22.5600686!4d88.3524678!16s%2Fg%2F1ptzp9wcl?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://kolkata.mallsmarket.com/sites/default/files/photos/malls/AvaniRiversideMall_Howrah_1.jpg"
                title="Avani Riverside Mall"
                locateUrl="https://www.google.com/maps/place/Avani+Riverside+Mall/@22.5632174,88.3211228,17z/data=!3m1!4b1!4m6!3m5!1s0x3a02782b4b85236b:0xf930670bfb37fe43!8m2!3d22.5632174!4d88.3237031!16s%2Fg%2F11byl604sw?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
            </div>
            <h1 className='sideheadings'>Historical Significance</h1>
            <div className='Historical'>
                <Hover1
                imageSrc="https://cdn.britannica.com/91/110191-050-7BCFD56B/Victoria-Memorial-Hall-Kolkata-India.jpg"
                title="Kolkata"
                location="Once the capital of British India, it played a major role in India's freedom struggle and is known for its colonial architecture and cultural heritage."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgH1Gbf8hiPVPCfgde3rBXeMpWwL_amAM0tg&s"
                title="Murshidabad"
                location="A former Mughal capital and a key site in the history of Bengal's colonial period, known for its historical palaces."
                />
                <Hover1
                imageSrc="https://i0.wp.com/www.indiatravelogue.com/mindscape/wp-content/uploads/2020/11/shantiniketan.jpg?fit=547%2C343&ssl=1"
                title="Shantiniketan"
                location="Founded by Rabindranath Tagore, this place is known for its contribution to Indian education and culture."
                />
                <Hover1
                imageSrc="https://www.holidify.com/images/bgImages/KALIMPONG.jpg"
                title="Kalimpong"
                location="Known for its historical role as a trade center and its significant Buddhist monasteries."
                />
            </div>
            <h1 className='sideheadings'>Travel Tips</h1>
            <div className='Historical'>
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Weather"
                location="Pack warm clothes for the hills and lighter clothing for the plains, as the weather varies widely."
                />
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Local Customs"
                location="Dress modestly in temples and sacred places, and respect local traditions."
                />
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Cuisine"
                location="Try local dishes at reputable restaurants to avoid foodborne illnesses."
                />
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Transport"
                location="Kolkata traffic can be heavy; plan travel times and use reliable transportation options."
                />
            </div>
        </div>
    )
}
export default WestBengal;