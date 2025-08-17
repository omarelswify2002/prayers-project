import Grid from '@mui/material/Grid2';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Prayers from './Prayers';
import { useEffect, useState } from 'react';
import axios from 'axios';
import moment from 'moment';        //from moment website (open and search when you need)
import 'moment/dist/locale/ar-kw';
moment.locale('ar')


export default function MainComponents() {
    const [remainingTime , setRemainingTime] = useState();
    const [nextPrayerIndex , setNextPrayerIndex] = useState(0);
    const [dateOfCities,setDateOfCities] = useState();

    const [select,setSelect] = useState({
        displayName:'القاهرة',
        apiName:'Cairo',
    });

    const [timing,setTiming] = useState({
        Fajr: "05:02",
        Sunrise: "06:24",
        Dhuhr: "11:53",
        Asr: "14:59",
        Sunset: "17:22",
        Maghrib: "17:22",
        Isha: "18:52",
    });

    const getTiming = async function() {
        const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity?country=EGY&city=${select.apiName}`);
        setTiming(response.data.data.timings);
    }

    useEffect(()=>{     //مينفعش نستخدم اسينك و اويت مع يوس ايفيكت عشان كده عملنا امر خارجي و بعدين استدعيناه
        getTiming();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[select])

    useEffect(()=>{
        const date = moment();  //عملت توقيتات الساعة من موقع مومينت
        setDateOfCities(date.format('MMMM Do YYYY, h:mm a'))    //الطرق دي مش بتتحفظ بتتجاب من الموقع
        const interval = setInterval(() => {
            setupCountdownTimer();
        }, 1000);
        return ()=>{    //الريترن دي تبع اليوس ايفيكت
            clearInterval(interval);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[timing])

    const availableCities = [
        {displayName:'المحلة الكبرى',apiName:'El-Mahalla El-Kubra',id:1},
        {displayName:'الفيوم',apiName:'Fayyum',id:2},
        {displayName:'مارسى مطروح',apiName:'Marsa Matruh',id:3},
        {displayName:'الاسماعيلية',apiName:'Ismailia',id:4},
        {displayName:'القاهرة',apiName:'Cairo',id:5},
        {displayName:'الاسكندرية',apiName:'Alexandria',id:6},
        {displayName:'بورسعيد',apiName:'Port Said',id:7},
        {displayName:'أسيوط',apiName:'Asyut',id:8},
        {displayName:'طنطا',apiName:'Tanta',id:9},
        {displayName:'بلبيس',apiName:'Bilbais',id:10},
        {displayName:'الجيزة',apiName:'Gizeh',id:11},
        {displayName:'السويس',apiName:'Suez',id:12},
        {displayName:'الاقصر',apiName:'Luxor',id:13},
        {displayName:'المنصورة',apiName:'al-Mansura',id:14},
        {displayName:'الزقازيق',apiName:'Zagazig',id:15},
        {displayName:'العريش',apiName:'Arish',id:16},
        {displayName:'العاشر من رمضان',apiName:'10th of Ramadan City',id:17},
        {displayName:'الغردقة',apiName:'Hurghada',id:18},
        {displayName:'سوهاج',apiName:'Sohag',id:19},
        {displayName:'دمياط',apiName:'Damietta',id:20},
    ];

    let prayersArray = [
        {key:'Fajr',displayName:'الفجر'},
        {key:'Sunrise',displayName:'الشروق'},
        {key:'Dhuhr',displayName:'الظهر'},
        {key:'Asr',displayName:'العصر'},
        {key:'Sunset',displayName:'المغرب'},
        {key:'Isha',displayName:'العشاء'},
    ];

    const setupCountdownTimer = function(){
        let momentNow = moment();

        if(momentNow.isAfter(moment(timing.Fajr,'hh:mm'))&&momentNow.isBefore(moment(timing.Sunrise,'hh:mm'))){
            setNextPrayerIndex(1)
        }
        else if(momentNow.isAfter(moment(timing.Sunrise,'hh:mm'))&&momentNow.isBefore(moment(timing.Dhuhr,'hh:mm'))){
            setNextPrayerIndex(2)
        }
        else if(momentNow.isAfter(moment(timing.Dhuhr,'hh:mm'))&&momentNow.isBefore(moment(timing.Asr,'hh:mm'))){
            setNextPrayerIndex(3)
        }
        else if(momentNow.isAfter(moment(timing.Asr,'hh:mm'))&&momentNow.isBefore(moment(timing.Sunset,'hh:mm'))){
            setNextPrayerIndex(4)
        }
        else if(momentNow.isAfter(moment(timing.Sunset,'hh:mm'))&&momentNow.isBefore(moment(timing.Isha,'hh:mm'))){
            setNextPrayerIndex(5)
        }
        else {
            setNextPrayerIndex(0)
        }
        let nextPrayerTime = timing[prayersArray[nextPrayerIndex].key];
        console.log('fffffffffffff'+nextPrayerIndex)
        let nextPrayerTimeMoment = moment(nextPrayerTime,'hh:mm');
        let remaining = moment(nextPrayerTime,'hh:mm').diff(momentNow)
        let midNight = moment('23:59:59','hh:mm:ss');
        if(remaining<0){
            console.log(midNight.diff(momentNow)+nextPrayerTimeMoment.diff(moment('00:00:00','hh:mm:ss')))
            let totalDifferent = midNight.diff(momentNow)+nextPrayerTimeMoment.diff(moment('00:00:00','hh:mm:ss'));
            remaining = totalDifferent;
        }
        let durationRemainingTime = moment.duration(remaining);
        // console.log('ddd',durationRemainingTime)
        setRemainingTime(`${durationRemainingTime.seconds()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.hours()}`)
        // console.log(`${durationRemainingTime.seconds()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.hours()}`)
    }
    return (
        <>
            <Grid container >
                <Grid size={6}>
                    <div>
                        <h2>{dateOfCities}</h2>   
                        <h1>{select.displayName}</h1>
                    </div>
                </Grid>
                <Grid size={6}>
                    <div>
                    <h2>متبقى حتى صلاة {prayersArray[nextPrayerIndex].displayName}</h2>
                        <h1>{remainingTime}</h1>
                    </div>
                </Grid>
            </Grid>

            <Divider style={{borderColor:'white',opacity:'.1'}} />

            <Stack direction={'raw'} justifyContent={'space-around'} style={{marginTop:'50px'}}>
                <Prayers name={'الفجر'} prayerImg={'/image/fajr.jpg'} time={timing.Fajr}/>
                <Prayers name={'الشروق'} prayerImg={'/image/sunrise.jpg'} time={timing.Sunrise}/>
                <Prayers name={'الظهر'} prayerImg={'/image/zohr.jpg'} time={timing.Dhuhr}/>
                <Prayers name={'العصر'} prayerImg={'/image/asr.jpg'} time={timing.Asr}/>
                <Prayers name={'المغرب'} prayerImg={'/image/maghreb.jpg'} time={timing.Maghrib}/>
                <Prayers name={'العشاء'} prayerImg={'/image/asha.jpg'} time={timing.Isha}/>
            </Stack>

            <div style={{textAlign:'center'}}>
                <select className={'selectCities'} value={select.apiName} onChange={(e)=>{
                    const cityObject = availableCities.find((city)=>{
                        return city.apiName === e.target.value;
                    })
                    setSelect(cityObject);
                }}>
                    {availableCities.map((city)=>{
                            return (
                                <option key={city.id} value={city.apiName}>
                                    {city.displayName}
                                </option>
                            );
                    })}
                </select>
            </div>
        </>
    )
}
