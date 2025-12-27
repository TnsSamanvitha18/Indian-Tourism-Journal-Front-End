import Hover from  '../hover/Hover'
import Hover1 from  '../hover/Hover1'
import Hover2 from  '../hover/Hover2'
import Hover3 from '../hover/Hover3'
import '../states/State.css'
function ArunachalPradesh()
{
    return(
        <div>
            <a href='https://arunachaltourism.com/'><h1 className='heading'>Arunachal Pradesh </h1></a>
            <h2 className='capital'>Capital: Itanagar</h2>
            <h1 className='sideheadings'>Places To Visit</h1>
            <div className='Places'>
                <Hover
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMU_oocNVuvoaUtumr1c52ce3A__X2Vogirg&s"
                title="Tawang Monastery"
                location="Tawang"
                bookUrl="https://www.trivago.in/en-IN/lm/hotels-tawang-india?search=200-426072;dr-20240907-20240908"
                locateUrl= "https://www.google.com/maps/place/Tawang+Monastery/@27.5867289,91.8568469,18z/data=!3m1!4b1!4m6!3m5!1s0x375cf5a73c4189b9:0x62f60b408839e67e!8m2!3d27.5867261!4d91.8577194!16s%2Fm%2F07s3s15?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaTvxLh5Cn0W943u3MR2i8HbEz3sTUdhQAiA&s"
                title="Ziro Valley"
                location="Ziro"
                bookUrl="https://www.trivago.in/en-IN/lm/ziro-valley-resorts-itanagar?search=100-7192948;dr-20240907-20240908"
                locateUrl= "https://www.google.com/maps/place/Ziro+791120/@27.5465525,93.8078328,15z/data=!4m6!3m5!1s0x3741612864517cd3:0xb9e78639773cc4ea!8m2!3d27.544912!4d93.8196686!16zL20vMDJfZzNw?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxR0lWM-PMqAAN1OwrHmxX5D2r9A_W39EbmA&s"
                title="Bombdila Monastery"
                location="Bombdila"
                bookUrl="https://www.trivago.in/en-IN/lm/hotels-bomdila-india?search=200-426114;dr-20240907-20240908"
                locateUrl="https://www.google.com/maps/place/Bomdila+790001/@27.2627541,92.4063706,15z/data=!3m1!4b1!4m6!3m5!1s0x375cac629073c86d:0x43cb4639e0d118bd!8m2!3d27.2644943!4d92.4159308!16zL20vMDVuNjU5?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0VZQxaIcPzH9JU7AMLnEcaCGLvpiTS6fIUA&s"
                title="Indira Gandhi Park"
                location="Itanagar"
                bookUrl="https://www.trivago.in/en-IN/lm/hotels-itanagar-india?search=200-64959;dr-20240907-20240908"
                locateUrl="https://www.google.com/maps/place/Itanagar/@27.0845653,93.5932372,14z/data=!3m1!4b1!4m6!3m5!1s0x3744009342853ecd:0xdeec075656369e83!8m2!3d27.0843682!4d93.6053163!16zL20vMDNjamIx?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
            </div>
            <h1 className='sideheadings'>Culture and Tradition</h1>
            <div className='CultureTradition'>
                <Hover3
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc8k8UN1zm-VVinl6BGsOweEY-_SpddAreIQ&s"
                title="Bardo Chham"
                location="A traditional dance performed by the Monpa tribe during festivals."
                locateUrl='https://www.youtube.com/watch?v=62NEcNTZQOg'
                />
                <Hover1
                imageSrc="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Tai_Khampti_diorama.JPG/1200px-Tai_Khampti_diorama.JPG"
                title="Khamti Shawl"
                location="Handwoven textiles featuring intricate designs and vibrant colors, worn by the Khamti tribe."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5VqI-7VAczjld_HfBQpEJ-CLrCyfFpM1g2g&s"
                title="Losar"
                location="The Tibetan New Year celebrated with colorful dances and rituals."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyxGD_t74oRQQpEfT9hs1bh-XapW9AWGzIBg&s"
                title="Traditional Bamboo Flute"
                location="A common musical instrument used in various tribal ceremonies and folk performances."
                />
            </div>
            <h1 className='sideheadings'>Cuisine</h1>
            <div className='Cuisine'>
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRytf3t6oyYz_SUoEWX5mgOmJGzSDwaK2NwPw&s"
                title="Thukpa"
                location="A hearty noodle soup with vegetables or meat, commonly enjoyed as a warming meal."
                />
                <Hover1
                imageSrc="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxQTEhUTEhMVFhUXGRcYGBgWGBgaGhcYFx0aGhgaGxcaHSggGRonGxcXIjEhJSkrLi4uGB8zODMtNygtLisBCgoKDg0OGxAQGy0lHyYtLS0vLS0tLS0tLSstLS0tLS01MC0tLS0tLS0wLS0tLy0tLS0tLS0tLS0tLS0tLS0tLf/AABEIALcBEwMBIgACEQEDEQH/xAAcAAABBQEBAQAAAAAAAAAAAAAGAAIDBAUBBwj/xABCEAABAgMFBQYFAgUCBAcAAAABAhEAAyEEBRIxQQZRYXGBEyKRobHwBzJCwdFS4SNicoLxFMIkQ6LSFhczU5KTsv/EABoBAAIDAQEAAAAAAAAAAAAAAAIEAAEDBQb/xAArEQACAgIBAwMDBQADAAAAAAAAAQIDESESBDFBEyJhUXHwFIGxwdEjMpH/2gAMAwEAAhEDEQA/AOzJwUfGK82goW0hSQ5I4Ry0oyTqS5+0PChClda5RVWc24xKtGbDLd74xCuUrdTTfFlDD084jVUROJRDCsRrlZgjN3fjFFERVHEmsO7MDLSIiqLIdVDHaJbPKKiEpDk6DdWvCK9tvREolMhlzNZmaUcJY+pX8x6b4GUlFZZaTekST0plgGcSlw4QKrU+uH6RxPgYoTLxUaIHZp3JPeP9S8+gYRmLWSSokkmpJqSeJh6FQrO5vto3jSl/22XpIi/dV1TLTNEmUHUXJJySkZqUdB+RGUia0ezfDK6kyrJ2q0ETJpJViDKCASEAPo3e/uhayfFZGIR5PAOyfhQiYO9aVk6lKEpT0xEvzi5K+EdjQO+qcs71LA8kAR6fZbMEoAOnpnAnft+PNTKlB1E0Az5wlZdOuKcntjVdUJyaS0jzPbD4bCQCuzKWWzlrYn+1TDwL84BbKisfSe0+QB+YgPzaseaSrmlKtqZxZKZawVp/WQAUkf3M++N6ur4ylCfj8wZW9JyipwKd17FWyYApMghJ1WUp8iX8oJ7H8NhTt7RhJ0Qlv+tdD4R6BddvSogKUK1ABfxaNK1yAsNB+rOccxB9KEZYkAK/hZZShgubi/UFpfwbD5R57tNsNOszrR/FlDUDvAcU68x5R7GuSuU5xOgaZkcvxCs82WtArixO48ozh1U4v+mFZ0kJL+0fO0skZGLqLSSGJaCraXZiSi0qSQZaVVSpGVd6ciHfJjSAu8pSpEwy1kHUEZKByP7R1KOphbpdzk39LbTvx9S4Z4TRi7k7vOIUJJL9em+IpU4Ghy9OUSmYUkHMaHdwIjdrGzOu5SeHpkk0Z0Iz/wAcYhfcQBTw9PZjq7SAd3lERKaPnru5QGRjBYBYMcmeg1OR4co7PWaDIe/GIUzjUCrhunpDpaxqKNlX3uziysDDQA0rqWOXpn4xEtZxEHNzujpSRkaj13vvaIiPwT618IooelZA51P25D8x1WRajnMkuen5hpld13JO7dziMknKpGY+8QhP2Y1EKHy0UqW4VhRZA7sxJJIiRUoAEmp1L+kVLMo00G/lFua51De6xAyJOWVOJipalEagRYUQAXc+bRUUWIp78IsoiWqmvnFaYfs0XZp9nSIl8h4GLBwUVCmfSH2ezlamSK8SwAzJJOQAqTpDykqYNUlgN75U3/mKt9WsIBs8s1/5ywfmI/5aT+gHM6ngBAykorLIk28IhvS8wxkyD3DRczIzeCdUy+GuZ0AxWiciIyISlJyeWNxiorCGQ5McaOgRaWSN4CHYe1ypdrlqnIC0k4Q9QlamCVNqx8HfSPfLLNxBikDdvMfPuySpabZIM5sGMO+T/S/DFhj3mzWhPeWolmoRHP6t8bF8r9hvp/dBmnbpwEtipsVOmsDezMiUi1LcAqKSQo5hs4zr2vxKl1NAGDaR3ZqeFrWtOQASD6wt63OxSx2GlVwra+po7SzB3lKUwFekeZTZxPaFy6sR+4gu2gnmcsSkfKD3lcRpA5fVnCCrIAJqYGO25fU0Wkkc2K2hUVa0arsOpj0u77zExhiy3ceJzjw+65zKTLR1PrHpmzNsQlQSasCXOu6njBvlHs9AtKW33DMTUqSpy4Dg0gTtlvShZwsDpoOUS33tBhGFLfY+EAdrtq1KLua+EZcpTevAUYKKyza2mvRM5Ms6pxA797mPLtsZ+JaZgdqp6Ub7wRWgrWWNBwjOvyyAyFDUAl+VYdofGQtfFSjgHLHa9DG1Zp++BNBaNexWiO1VZ4ZwOooXdGlbLPh7yXw03d33vit2rjLf190jTsM56Go1G8RnXlZDLU4+U5HdwgpxxtFUW8vbLudSsg7s+nWJMT/Nx/LPFFC9POJwpxx9t75QGRlonQcQVuHieQhqd+7TfDcW6Hs+T0bX1fKrxYGCROjZ59d3vfDUINaMfb++MdUAOHX7Q5BciLKOAe6QokQzZ+RjsQgW2bKruw6RaVln4/tFSVOBGRLRLOUGrz6dYIIUxIfPpX7RDMNQw/eOKmhjFXtg1XOfjEITTFUrrFWYgb4f2qdAafmJbOgKUz4UgFS1MO6hIdR8Mt5IGsQorWi0dhK7QUmzHTK/kTkubzzSn+46CBsCLV628zpqphDAsEp/ShNEpHIRVBhOyfJjFceKHPDQCohKQVKJYAByTwAi9ct0zbXOEiQkFZBNSwSBmondUeIj1rZnYyVYU4lhMyc3fUc+IQ/yp8zrC9tqrWRiutzeAHsPwytsxIV/CS4dlKLjgcKSH5ExoXb8M1KDzbQEnVKEEsdRiJHpHqlz3kJhUjIBstN0S2uQAtTUcV5j85Qr+pscFKLNvQgpcZI82/8AK1GKtoVh4JD+OXlBJcN1Gzyl2cLK0DvIJzDviTSlDX+7hGsqYcJJLN9oHL8vMpwLlHvJclJ+pJoRCd3UWWLjJ6GaunhF5itmivZOSU4luFGpqyeGkT3bYpMmWUmcAncM/GMu67/RbJBViIXLZMxGRG5xuLODGfbbClSMQnVH0kJ9WeCTSeEgnlrbLl43tZpThBxH+Ufikee7W3uVAj9W7cI0rekDNQNNA0edX5eYXNZJ7qaPvOvSN6auUsgW2cYhPs/LwJxmqjBHc9q/iFJNVDPin2YGLstSShNRyjV7fs5sojeH5Gn3iSX1JF/Q1Z6CtTZF9dYjtVmWiiWJ4ikXbwW26K6LwWpSUIHaqUWSlqnrGKa8GryZU8rFO6Dy/eBHaK3qwlCiCTTPTWkevDYubMOO0zAhwP4csP0VMPoB1i5/4YkoSwkSlDUFAJPU5xtC1QltGM4uSwmfOUT2ZbGPWb22Dss445SDLUPmlpOEK5DIGBjaPYFciV29nUZkv6klipPGmbbmfnHQr6iEmIWdPJIybFNjVpMSUKyOu46GByxzY2LPMjpweUcS2PFmLNSUKKVZjz4xMhe/30EaF/WbFLE0fMmiuI0MYSFRhNcXgfqmrIZNBJ4nw/MWEKoCT5Z++MUZa/bxYlTA/wDiLTLaJlBqA6bm9ImCQAGzzJzHCnKIhL1JpzhiBu9/tWLyC0Wf9SNc/fGFHETKCvlCiwQrs8xs+MSTJydTl94qrVTjESkud0WEWLUtgz57hFYh6w5TnN+HvrDFPkH5RCDHfUw68pnZWYJHzTySeEpBYD+5YP8A9YjsizKWQA+JSgBpUlh5mKW0E8TJysPyIaWj+iX3QerE9YC2WIlwWZGOTD5EhUxQRLSpajklIJJ5AVjU2XuFdttSLOgsD3lq/TLBGI82NOJEe+3VccizSTLs8oIKR8zDEptVKzJ5xz7LOK0Owhk8/wDhDs/PkT506fJXLHZhKCoM5Jc04YR4wcWxSpszAlDnflTe8WbrtSjJUVfSpQ5MTGPYJ3bGYrGUlBYEbtftHOts9Xj87Hq4cM/GjYu+5ihYmYgCAQzvnvMT2+2pJIcAivhQ/mMWdf4lhSV/M3jxgTvG/Mfclu2qlEOSYB2pLjBfcNVOUuUjUvzaNIBloqcy2TwMCYo4lKzOXCNOwbLApEwzc6kEv5xbtVhlBPzZZwON5fc1ylpHmF43hOsqzOkKYnurBDhSSclDWuWoc74o2nbOcsVloHIq/Mam2FpkBK0pUCTQAVrAvYbnmzE9oEtLdsaqA78OqukdOiuMo5kjn3WSjLEWNvC+J04MpTJ3Jo/PfGc0EaLiQPmWfJPq5iZFz2cfMVnk/q0MpRWkLPk9sHbHa1SyCKgaQX2PaSSrCVsCNDEdk2VkzSQhZSdAX9TSKd67GT5LkDGkajPwgJ0qew4WuGjS2h2sQQBLLnhHo/wksARITaFB5kyuI6A1AB0o3WPBVyaGPpjY6WEWeUnJKUIbmwAhO+qNUVj6jNVrsbyEtoWGdhwJqT0jNmWZa6hwOQEai7SGoAVafkx2x2oBwqqj5RlKMZy2wlJxWkB1uu9aTiPQxiTrUBKnJWGxeSvwR6Qe3nbAk1IKHLhhlw3DjHm221vlqwCWzl3b9O4xksKXFG23HLR5FeXcnrAoMTjrX1eL9itES7RWcKldpqD4glvxGHY57GO7Rbo4fVUZyHNkCVJY5EMesBVukGXMUg5pJH4gmum0RW22sjKlTh9acKv6k/tDV6zHIl0j4zcX5B9C4sImRSBiZBhZM6LRryFukpPSEARQ6c+vlFGQcmz8o0JU065lo0TM2hmIigfz/MKJSXrl75x2LBwFkyW2sNlMKmJDIrUxyXJBz35wZRGtSdIaW0B/z78otKkAZHX36QiFM5A6lohBl3rKMcz/ANtC1j+psKP+tSfCBUFylCaqJCQOJoB4mCa3TGs0xm7ypaKbu8s+csQL2awKnTZclHzTFpQk7iogPyDv0he97SNafLPd9htk0WFL0VOVSZM/2p3IB8c4MEEPhd6Rl2GxhCEpK1LKQAZis1MGKiBSprF6yy9Xydve6OXCUm9nQnFJaM++ZqZNnVxKj5kuYENlbQlcpVWIrzeprGjt/asUvsEGqqU3fV5UiLZG7kIkkUKj5e/vCupWPHZLA1Fcasvu3kGtoLTiLKzgSmTFIUQSSPsdYK9uVoQQkEYzWkCa7QAoY9QKwVcdFykWkWomiJqh1iO3KVhOOYo8CaRWvFcsAqpGLZbxM+YmS5wEutW5CarY72BA4kQxCrL0jGduO5PYbpQT/qZycSVE9lLOSgmhWr+TECANWOmdq33m5xKPLcBuSMgBujl5WypWQEijJGSEJohIG5gB0jGk2KZalHCdFKA4Jp0c0HI7oclLiseELV18pZ+pp3TZlWlQdRQgv3g2IioBY5uoBIAB14PQt6DKcpUs97D3uGY4n9oLrNdyZKAhMxk4e+pzhlpbEQlKi9Vk+NYEb7siSsYFKKSWJUQC5o+TDj0hONvOz4OhKj06u2x9hvFSFDEG1rT0j0O4L4lzBhJU5HyLq/InOAi5UBxLmSyXcElYCcIY5EHUb94h9rsc8Y5jMy8CWqk4A/dOYZIFGy3NF+rKMtP/AAL9PXOHuW/gKdrtkpcxBnSRhORAzfcd48xSD/Z28JSpSQ4owbc1AIENir2FoQqROBK8OR1TqDvb7cIwbfaDYrYApZ7JagxyAVnXox6wd/8AzVqUfHdCUIehY4S/ZnsBm0mLH0sB78IyLovek1TuUrw8u6k/cxbsiv4UwhThTemnjArcimmTZZym94f1B/UHyjl7T+cf2OpJpivq8lLcA5wHWqSpSqiCy1WZIerHjkYwr2nKSDVI5ZxpThPRdiygL2rtTNJHBSvsPe6BwGNTaC0oWsBBdnc/aMuOzUsRRyLXmTNy6LRpG5fau0sagc0EKHLI/aBOwrYwT2VWOWtO9CvIP9oeg+UcHLsjwsTBFociGQ4GFh8sSlVjRSvMxlYotylHSDiwZI0O3bRPvpCiITRqS8KNDPAc9unNzqwzhG0pI1fkc4glAFXT3nFlKiKDygiiJSgRqB7384a4yA5+2h00sKpff1jgWBpxpRuEWQp36sCzoA1mKP8A8UD/ALjA3JtxlTZU0FuzWhb7sKgctco3Nqp38CWcmWv0RAdaFuIXtWZGlTwv3Ppq8L0KGIDpSQS36f8AEaarcFJKklLYR1jxTYjbwnDZ7WXcBCFtmMglXHcrX1M5c9dUyyUrGQzCk8t4y8I4c4WVSafk7EHCyKaJ5tnVMUtSs38v8xYtF5Js1nCRVano+u87hA7Ot1oBcDmz58U5xnWmetRxLd4zjFpYNpbK9rsypiitZcmtfdBA7tRakyuzo74hTdR/tBGuYQHUQI82vy8O2mlX0iiRw39fxDfTw5S+ELXz4x+SC2W5S6VCd35jQ2VSMcwn9GHxIJ8kxjRrbOrYr393wq/2jopJdhBtvuW74dSkoAJzJADlgM2jaTO/0cpSZUtKlYqqWTiBILACmTnINVXGB68LQpEzEnlXm48CAekad7XxMJAemFOubDU+MJ3JtpeDp9O4xTk+/gzVLtSl/W5IU1QHNUmC3Zu5FJX/AKiaVTFJPyuCkKKXTiKi+J30GmcZVxWxSUKmulkdzvOSMQLYWNWAIL5BThzle2ctR7KcpTkYmAStgkqpjzcmmRDZRlOTw8JLBtXFNptttmreCiZWBJlrmqUanERL3IS+ZOm99IDLXblOJSzQ11LGv05Avnugju2ZIlFSlKxTFlKkhXeKS9cgU1GpD00gWtbCc4cHcavz8YCmKzjAfUSaWcmjctu7GciYkl0rSHLju601eCb4uWZ0pWAatU5Fw9PCvSAabNKlAHMqSzcco9E+Iw/4SXl8tX3hLQ7Sms/Y53UyUlH4ygX2V29mWaUZE4KmS/pUD3kjdXMeY4xbVtzKJcJWkguCw06wDNG9sVcAtlslyV0RVczQlCMwOJJA6k6QFnTVZc2gK+osWIo9VuKSu32dM1YMmWt8JbvzBvSDkDoTnuyfRGxlgkpc2ZC1amYMRL/qfPlBYqSlOFkgJloSyRQBhSkZCrR2kucoZgjwrHLlmLajoeT5JZLC9nbItKQmRKKCKjAluqWalQ0ecX9sLd6Jz95OI/IlRCBxAFRydo9FuW0EJBVqFN5j7QD7ah5yVEApBY8BvDRtG15WNGfpp5T2eU3/AHamzWhUtKsSKKQTnhOh4ggxr7OJxqAGoI8QREG0t0GavtJS8RAbCqhYPkeuRjN2YthRORVu8I7fTWZSycfq6sPKM6YO8RxMNMOn1WrmfWGmKfcNdh6FRakCmcU0qrFiQtuMEimaEucQGcQogSxhRoZh7KDjMfvDlJehVT349IrF+P5iRKSogngR0MHkrBHODU3cIhXMwhhrqzt58YntKSC7ivWKUy0HT2IvIJX2hrZwXdl55fMN39sCKhBdbBis8xO7CvwJB/8A1Av2cY290FV5XyQhEFdz7Wz5WELJmBORJ74G7EcxzgelS4uSZEZShGaxJGinKDzFnpN07Qy7WTgSsTAHUnCTyIKXETXjd1pbEqzTMP8AWk/9OcFnw/uAWeyywpDTFjGunexKrXkGHSNXaG0pCcOIAjT8mONdFRblHt4OvTZJpKXc8S2isVpMo4EhA+pqqbnpAlJuUEfP5R7sm7FTQ4FNYAtoLhKZxSlLDNQGh3jgY0puaWCW1KTyec2uwqlhzVO8ffdDbvmYVj3739I9KtezSf8ATmlCDHmC0FBrmPAw9Vbz+4lbXweV2Ny85bpf3WK1mxTClB+VOe/C9a8o0bPhWkYaghxw0Ug/zDzBB1iuiWZEwLYkMcJBIrvpm26KsWNjHT4muP5gvW+wplS0UAUO6UKNHZ3pmohSaaNxjTmWwyrNLQAiYtffxJagPeKSVa6Fs2gbtd4doR2gC0u2ZoCXLceJghtV/hOFElCEpSE4XY5Ch4sPB4VmnhJrI5W4pvDwkZNuWuUcKkFKRXhVnwtQOGrFESSpRWTSjOQSX/x5wrzvBU1RK1OXqTr03RDZ5ilEIlgqUSAABUxtCDS+Rayacu+UalxyO2tklKR8qgo/2Fx0dh1gx+Ks8iVJQMmZ3dyqrbyMKAX/AJhEmydxpsEpdotCkhTOod0sNEB81muXHdANtRfSrTNKiokAkgaJKmcAbgwSOUNRjhYEZz5Sz+ZMhMG3wkWBeCQT80qYkcT3T6JPhFDYvYi0Xgp09yS7GYRm2YQPqPHIeUexWLYWyWQJVLlJM2XULKnWTrXTkGFcoW6i1cWjSmD5JhJaVdxdc2r5NGBcCWmTZSgWWmnNJp5GLsi3oWlwrWo1BGYI3x2wygZoW4GFz6xzu8kx7tFoxVW4SVmSuiFHunVJP2jBvB5cwCakqTVlb9xHHhEm200FbDjDp1p7SwoMz5gKH3viQXkKTB2+bEhWKag04Zg7iI83WDKtBfe4POsGBtJCixoaNArfcwKmJAzDvHS6fKeBDqEmiko1PMxwxwQ4mGxUcgb4emIgYmlCLRGTpKgNPKFHARvHhCgwQ/B1hyTWKqZh1L1iZJ6RoZnVLJHeAPvfEa5SSKAP4RJNHH3rFKckRCHUSCQU0qkppxy82gaTKgjdmOsZttlNMO5XeHX94C3cckhqf3/ory5UGXw5uftrUlZAwSe+p99cA54q/wBsCkowcfDC1/8AErkj/mIcHQYC/wDuhSxyVb49xmCTmsnpdot65ixKl0J13DUk7ogl2RCphQCS1VrV9tznThwiW2rTZpamLrVmfsOEZtjnlMuWTnMJWeWnkBHEy+Xu2/P+f6dZL2+3S/NhEmUiWk4KPpvPGAa/rOoT8ah3VUB5QQ2m1KVREDO0NqJASouUl4uc+UlouuGPJVmTEplzEqOhy0pHml7XShFnK10Ld3idPOC+1zCqmSdSYHNsO0nJQhILAgS0gVUcvQmGqG1JZMrl7QTu62dmWLlBIxAM4b6kk5K9RQwXWO1y1JZZxoP1sc/5k5pV66E5wMzdnrUiYJarPMxkOAzuOYpFqVc1qQof8PPSrhLX4OAx5R0sxku6OcnKLyshOrY2XOGKRNGlDv3AjOIDsJagnCMJToCtIHDMjeYq9rabMEqnWUgHJREyUSeaCAD0iO0bXzqYO0lgBm7Qqfi6g/rAejF7Tf7Yf8jC6uS1JJ/dNfxguSPhxaFH+IuUgc8Xkl42bHYbFdwxqUJs3Q0JG/ClmHMkwFz9pZ6gxUrmpaj4AECMeYtSi6iTBxil8/cynY5fH2CLajatdpUwogZJGQ/m4q46RtfD74bzLeBNnKMqzvQt3pm/D+lP82um+Mf4c3Mi1W5EuaMSEpVMUnRWEgAHg6hTVo+kJwSJaUhkpSBUacAIwvu45S7hVV8sMpy7ILPLEqWAlCAAkIZgBodesY9otCkLcnu51zH5jWVaAGHgNW3kw6ZMQpkkJL8PznHMk+Xkfj7fAI2iXhm9sh8C2C20OQVXTQxQvXaGZZV4FjMApIqCDUGNy+LSLOoylgYD5PmOVYCttLWmbOGCoSkJH2goLwW/qZNsv5M0lRUDvrlzhtpv0qlhCSW5FoxtpLiTKlgqpMIdvzAmmapmxFtzlofrpjJaE7LZJ4YQXheWAUqvdu4mMGWSSScz94sybAVIUoZgjziHCRTI68GhuNfEVlZyE0OEIR0QQAjEiFb4Y0PSIshYBHDwhRDi4QoLJWA2klzvr+8TFZGe7zeIyWbdrCSK9I1MiZS+XSIlS30joU8cC2ypFFkSyGcn8+EU7R3kuPp8wfwfWJ7QnwPCIJbA+RHP9otJPTAlnujPmLgm+GlrQi3IVMU3cWEbissyT0xdQIGrdLwn30iuhTFwWOYI0OkLyrynE1Vqypo9n2rvIlwHfQc8otbQWkSuyGiAlJ4BmJjz5e0Jny0klpqWf+Yj6hv5Rp26/O3QCWCtQ+uscR9PKDw++TtRuhNJxejbtlrWh+9Q5EeXSB68rauqyyo7Z74DCVMIy7p4bjGdaJ5XNTZZVVLNSPpGsXw2Fz0UUC02qaES2Z9HYPqdSeEen3Ps5LlSx3TMnM2M1wvm37ecbVwbNyrLKShCBjIHeOjgYusENlly5SGcEncNY29PPfRg7MdtgwqypmSQCnDNRkWdy+YOlNIt2CUVIdQD5FtDF602ZJS4BBavOMO7ra03XUKGhIyp7zjB6aTNFtNoZfthTOlLlTPlWCOI3HmDWPELLckyZaxYwB2pXg4b8X9OHvco9yvWa9Ybs3cCBaJtrKR2ikplpLZJFVEcyw6QfTdQ624r8ZnfQppSZj2P4dWOzpZcsT1tVcyofgjJPrxgR2i2IkrJNn/hL0TUy1dM08xThHrV7oU1POByZZh9UxPRz5wDvmp55GkaoOOMAb8H7tXKtlpTNRhmJloAfcpRJIOoOFOW6PULVNdaUDIV5tX7QL2yd2Ku0llJphO8DPPc8T7O3kbRNLlsKVZ+H3gbJu2WQoVquJHPvE9sX843bIt04waHLpn+OkC9+WMJXmavGzNJlWKWGIIBLcyT6GM8YWTR7Bj4i2lfaJrkPWBGyzyFYz3iMnyfjBNf1o7ZONWQDBX5gWWoOwI8YaqjoxseDG2onKIKlqJUssT7yEDSRG5tFNSQBmXeMuxSsSgI6VMfac2+WHkKNn0BMpc1Xyy04q6qdkDqa8gYGFqcknWCDaWd2SEWROae/Nb9ZyR/aKcyuB0QxN+BetPGWdEdEceOpaANDrxIgwyFFkLIbX1jkRhfCFFkDgaOXajb/ZhuJmY+tYgEzedXhksnfvjUxL8tdHaIwqsNlqcbo4S0Qs6oPEYQ0cVMZhDgfGIQit1kxJdvZjBVQsYK0oJYae9Iy73u7UdPxzi8ZMZe3fgyQqOTZqxVKiDHAIlCYvipLDMlNxeUUp14zsiQekFnwhmY7yHaGuBRSdxBT9oHV2d4KfhdZwi8ZZydEweT/wC2E76lGDaH+n6hzkkz3S22nEpk5u1N8OFpTLYUKzmTUdIrrIloUsmpDD7xgWO3doVvmkUbc9fWOJK2XLPn+DsRrTXwFk22d0l3bwgK/wBWoTFrLAOTnnGzeFqCEJSKAjPjxgHvO8A5BI4CAlKU5GlcFFM2rTegWwZtYN7GezlpB0SPGPIJd44Ev8x0H5OkeqS5/aS0qGSgCOoeCinDYNmHhArtReynLEtAj/qVqNCYPbzulM3MsIzRZLNZEKmE415JdmB4D7xIxXkLlrCMOwIWshJdtXineE1dhtCVh+yX3ST9JOT9RnFde0CkqOHyirtjfyV2RSSrEpTJw5Md/Qh+kbwry0sdzOc8LJuLvdMwjvAndvgit18InSGeoEeASrzmJIIUS2+J139NIz9Y3fRvsYfqovYaW+9WxIGUCtvvQJcJqfSMafaVr+ZR+0RBMM10KPcXne5DpiyouS5jbuOYJAM9Qcp/9MHVeim1Cc+bcYqXdd2J1KOFCaqV6AcTEdstOM0DJFEjcIaS47FG+TwRTFFRKlFyS5J3w1o68JoEM6kR0ZwgIcIhDoEdAhwEOOcEQaEwokCBCiYKyEhS59+kSoBNM+YiMKGQzhyMqFunDfvjYwRKElvdI5jFB5xxBqeTRxQru8/8RQRME6DL0iNKcNSXr+c/CGS5tWJLdItyilq+6xCDJEw5l2MPUygBp+dYfOALDQGvCHol0d26xCGJb7FXjod8U0pqxzjenAOxqNeUZ9oSHNO7odQOMaJi068duxHJlxt7P2kSLRJmnJCwT/SaKPgTGbIT1iwaQEly0y4Pj7kes7S23EyUlwd0RbL2X+IsGgKD4giAG579UgpRMLoFEk/RwJ/T6csvQ7ktIC0v9YIccn+0eft6WVM/d58noKeqjdD2/wDhbvKUFSmpiSG8MjAFeNzOqoflBDeV7CVPAJ7poesY6b2wT1INUmoeF4ZexnsjEtFjEtCj3mEHF03oDZJRSrJCUkZspIYg9RAvtfectUtKZbVqptG0iv8AC+2S50y1SlsQ0sp5gqCm8Uxtwcot/Qzc0mkFkjtZyStSsEsE11LbhAdtBaXWEpNAY3dqbyRJSJMpyf0guQ+pgZn2JaJXbTQxVRI1rFVpNlyeEYMxSsxm5ECdoUoqOIupy8a982hUuYCgtid4xFzCSSczHUpjjZzrpZ0cMIJhRJJLGNzAmkWMq0jdu64wxmTSES0/Mo+gH1K4RyyTkoTjmlhogfMr/tHHwEZ17XsueQ7JQmiUCiUjlv45mNVxivkXanN/A++LyEwhEtOCSl8KdTvUo6kxnNHEiOxk3k3SSWEKOiOQ4JiFnYeBDWidMs5jlFkHAhjSo0hrbhDocGggWzohQukKLKybypiWpQ8vvFhAdIhQo1MUJRo/uuUcWoitMo5CighiSTu3iJZZrU5woUQhKkOWEdVu98I5CiFkUzXeIjIhQosorLdJdJbho/2iWTawqmSoUKLjt4MrYpJtEqhFiwX1Ps7dkugL4VVT01HSFCgpQjNYksiqslCXKLwzPvva1UxTrlt/SqM87TuxUlRI1o8KFHPl09cXhI7FfUWSim2Uryvxc0YRQa7/ANoqXZb5kiYJklZSoajUHMEaiFCi1CKWMFucm85N2zbZTQvGqWhRz1D+sNvrbKdaFArSABkAaekKFFKmC7It3Tb2zEvC3GaQSAGyAiq0KFBpY0A3nY+Wh4mBCcqmOwoIHu8ESlklyYQhQoosdHY7CiEOND0woUWQmSImOXPyhQoJAsehD0ESGQxA368IUKCBIwkwoUKIQ//Z"
                title="Momos"
                location="Steamed or fried dumplings filled with vegetables or meat, a popular snack or appetizer."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIXvH_l76Gs5A9SaFoiO3fVc6QftOH1tteAg&s"
                title="Pork with Bamboo Shoot"
                location="A savory dish made with tender pork and tangy bamboo shoots, often cooked with local spices."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi78NBdT8Rbd5kY8K-eLLKK95ZIV4ugVKozA&s"
                title="Ema Datshi"
                location="A spicy cheese and chili dish, though more commonly associated with Bhutan, it’s also enjoyed in parts of Arunachal Pradesh."
                />
            </div>
            <h1 className='sideheadings'>Wild Life and Nature</h1>
            <div className='WildLife'>
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD2vQqR_P8HCblJK2D2NIe-8GHRqubcyovdA&s"
                title="Namdapha National Park"
                locateUrl = "https://www.google.com/maps/place/Namdapha+National+Park+%26+Tiger+Reserve/@27.4770469,96.3881556,11z/data=!3m1!4b1!4m6!3m5!1s0x373e8d127c4f1835:0x78a85d849b34eea!8m2!3d27.4454717!4d96.5358093!16zL20vMDhfeDBr?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLC0X2DIEQhL6-EScVpPdARkAp6I1caQVBLw&s"
                title="Mouling National Park"
                locateUrl="https://www.google.com/maps/place/Mouling+National+Park/@28.4738185,94.7458715,17z/data=!3m1!4b1!4m6!3m5!1s0x374018e5cce3b903:0xe2690079c4fad063!8m2!3d28.4738185!4d94.7484518!16zL20vMDhfdmQx?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-nqIJjRE018rTf67pJfL6SKMLYZCcpU-wCw&s"
                title="Khamlang Wildlife Sanctuary"
                locateUrl= "https://www.google.com/maps/search/Khamlang+Wildlife+Sanctuary/@25.521334,89.9032059,7z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://tourmyodisha.com/wp-content/uploads/2023/02/SessaOrchid-Sanctuary.jpg"
                title="Sessa Orchid Sanctuary"
                locateUrl="https://www.google.com/maps/place/Sessa+Orchid+Sanctuary/@27.1069027,92.5227423,17z/data=!3m1!4b1!4m6!3m5!1s0x3744ab0cf0698dd5:0xb686238015390092!8m2!3d27.1069027!4d92.5253226!16s%2Fg%2F11t_md1gdx?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
            </div>
            <h1 className='sideheadings'>Shopping Destinations</h1>
            <div className='Shopping'>
                <Hover2
                imageSrc="https://www.onlinetraveldiaries.com/wp-content/uploads/2019/08/craft-centre-emporium-itanagar.jpg"
                title="Itanagar Market"
                locateUrl="https://www.google.com/maps/place/Ganga+market/@27.080744,93.5917258,14z/data=!4m10!1m2!2m1!1sItanagar+Market!3m6!1s0x374407d185955e3d:0xedb0804d5d1f5f7f!8m2!3d27.0866204!4d93.6113146!15sCg9JdGFuYWdhciBNYXJrZXRaESIPaXRhbmFnYXIgbWFya2V0kgEGbWFya2V0mgEkQ2hkRFNVaE5NRzluUzBWSlEwRm5TVU5xZWpsRVlUUlJSUkFC4AEA!16s%2Fg%2F11rr2vddvh?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://content.jdmagicbox.com/comp/def_content_category/markets/2-markets-2-gl1cz.jpg"
                title="Ziro Market"
                locateUrl="https://www.google.com/maps/search/Ziro+Market/@27.5667232,93.805785,14z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqphLX80lVvBfvyM-4NMGAK9ggpJ5oLPTt9g&s"
                title="Bomdila Market"
                locateUrl="https://www.google.com/maps/place/Bomdila+Market/@27.2617301,92.4183594,17z/data=!3m1!4b1!4m6!3m5!1s0x375cad6cf776578f:0xb597d4d0fdef6951!8m2!3d27.2617301!4d92.4209397!16s%2Fg%2F11fkyxkh68?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
                <Hover2
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTicRAILPKKH7fEVUSgsoh0LZb8PfV35JF_0A&s"
                title="Tawang Market"
                locateUrl="https://www.google.com/maps/place/Old+Market/@27.5945555,91.2612491,10z/data=!4m10!1m2!2m1!1sTawang+Market+arunachal!3m6!1s0x375cf5bcb408db83:0x587cfd4f85a74e68!8m2!3d27.5945555!4d91.8709903!15sChdUYXdhbmcgTWFya2V0IGFydW5hY2hhbFoZIhd0YXdhbmcgbWFya2V0IGFydW5hY2hhbJIBBm1hcmtldJoBJENoZERTVWhOTUc5blMwVkpRMEZuU1VNdGJpMU1ibkpuUlJBQuABAA!16s%2Fg%2F11rvls8k0_?entry=ttu&g_ep=EgoyMDI0MDgyOC4wIKXMDSoASAFQAw%3D%3D"
                />
            </div>
            <h1 className='sideheadings'>Historical Significance</h1>
            <div className='Historical'>
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMSMsies0uwa8SLFuaFlQ-C0dwf5GwNIqXCw&s"
                title="Tawang War Memorial"
                location="A monument commemorating the bravery of Indian soldiers who fought in the Sino-Indian War of 1962."
                />
                <Hover1
                imageSrc="https://media.tripinvites.com/places/itanagar/ita-fort/beautiful-view-of-ita-fort.jpg"
                title="Ita Fort"
                location="An ancient fort in Itanagar, known for its historical significance and remnants of the 14th-century architecture."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJ5vcyLhvuSVpBjeTVJw7A0DvRULkTjFiUpQ&s"
                title="Taktsang Monastery"
                location="A revered Buddhist monastery in Tawang, known for its historical and spiritual importance in Tibetan Buddhism."
                />
                <Hover1
                imageSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoitwRTtRjgBPtbIGt8Oy-nFLpgrcw7BPfF5iLRZ7n9Ut0fdd7W03Q1BpxkyJpqS0B2k8&usqp=CAU"
                title="Dirang Dzong"
                location="A historical fort in Dirang, significant for its role in regional defense and cultural heritage."
                />
            </div>
            <h1 className='sideheadings'>Travel Tips</h1>
            <div className='Historical'>
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Permits Required"
                location="Ensure you have the Inner Line Permit (ILP) for Arunachal Pradesh, as it is required for non-residents."
                />
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = 'Prepare for Weather'
                location="The weather can vary greatly, so pack layers and be prepared for cold temperatures, especially in higher altitudes."
                />
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Respect Local Customs"
                location="Follow local customs and traditions, especially when visiting tribal areas and religious sites."
                />
                <Hover1
                imageSrc="https://images.travelandleisureasia.com/wp-content/uploads/sites/5/2024/06/28120553/travel-abroad-tips-1600x900.jpeg"
                title = "Carry Cash"
                location="ATMs may be scarce in remote areas, so carry sufficient cash for your travels and purchases."
                />
            </div>
        </div>
    )
}
export default ArunachalPradesh;