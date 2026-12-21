/* Pengaturan toko. Ubah file ini saja, tidak perlu mengubah kode lain. */
const SHOP={
  name:'Senaraya',
  /* Agar pesanan dan pesan kontak masuk ke email Anda, daftar gratis di formspree.io
     atau web3forms.com, lalu isi alamat endpoint (dan access key untuk Web3Forms). */
  endpoint:'',            // contoh: 'https://formspree.io/f/xxxxxxxx'
  key:'',                 // khusus Web3Forms
  email:'evandwika05@gmail.com',
  phone:'+62 881027576682',
  address:'Jl. Simpang Gajayana 611i',
  hours:'Senin sampai Sabtu, 10.00 sampai 20.00 WIB',
  bank:[{n:'BCA',no:'1234567890',an:'Senaraya'},{n:'Mandiri',no:'1234567890123',an:'Senaraya'}],
  /* Opsional: ganti deskripsi atau tambah spesifikasi per produk.
     Kunci = id produk (terlihat di alamat ?produk=...). Contoh:
     'akustik-yamaha-fg800':{desc:'Deskripsi Anda',specs:[['Bahan top','Spruce']]} */
  detail:{},
  /* Foto produk (tampil di jendela detail). Kunci = id produk, isi = daftar [file, teks alternatif].
     Taruh file di folder foto/. Ukuran ideal 1200x1200 px, format WebP. Foto pertama jadi foto utama. */
  foto:{
    'akustik-yamaha-f310':[
      ['foto/akustik-yamaha-f310-1.webp','Yamaha F310 tampak depan keseluruhan'],
      ['foto/akustik-yamaha-f310-2.webp','Badan gitar Yamaha F310 dari sudut miring'],
      ['foto/akustik-yamaha-f310-3.webp','Kepala dan leher gitar Yamaha F310 tampak depan'],
      ['foto/akustik-yamaha-f310-4.webp','Kepala gitar Yamaha F310 tampak belakang dengan tuning pegs'],
      ['foto/akustik-yamaha-f310-5.webp','Bridge dan soundhole Yamaha F310']
    ],
    'akustik-yamaha-f370':[
      ['foto/akustik-yamaha-f370-1.webp','Yamaha F370 tampak depan keseluruhan'],
      ['foto/akustik-yamaha-f370-2.webp','Yamaha F370 dari sudut miring'],
      ['foto/akustik-yamaha-f370-3.webp','Yamaha F370 tampak samping'],
      ['foto/akustik-yamaha-f370-4.webp','Kepala dan leher gitar Yamaha F370 tampak depan'],
      ['foto/akustik-yamaha-f370-5.webp','Leher dan kepala gitar Yamaha F370 tampak belakang']
    ],
    'akustik-yamaha-fg800':[
      ['foto/akustik-yamaha-fg800-1.webp','Yamaha FG800 tampak depan keseluruhan'],
      ['foto/akustik-yamaha-fg800-2.webp','Badan dan soundhole gitar Yamaha FG800 dari sudut miring'],
      ['foto/akustik-yamaha-fg800-3.webp','Kepala dan leher gitar Yamaha FG800 tampak depan'],
      ['foto/akustik-yamaha-fg800-4.webp','Kepala gitar Yamaha FG800 tampak belakang dengan tuning pegs'],
      ['foto/akustik-yamaha-fg800-5.webp','Bridge gitar Yamaha FG800']
    ],
    'akustik-cort-ad810-op':[
      ['foto/akustik-cort-ad810-op-1.webp','Cort AD810 OP tampak depan keseluruhan'],
      ['foto/akustik-cort-ad810-op-2.webp','Bagian belakang badan gitar Cort AD810 OP'],
      ['foto/akustik-cort-ad810-op-3.webp','Kepala dan leher gitar Cort AD810 OP tampak depan'],
      ['foto/akustik-cort-ad810-op-4.webp','Tuning pegs di belakang kepala gitar Cort AD810 OP']
    ],
    'akustik-cort-ad810-bks':[
      ['foto/akustik-cort-ad810-bks-1.webp','Cort AD810 BKS tampak depan keseluruhan'],
      ['foto/akustik-cort-ad810-bks-2.webp','Badan gitar Cort AD810 BKS warna hitam dari depan'],
      ['foto/akustik-cort-ad810-bks-3.webp','Leher dan badan atas gitar Cort AD810 BKS'],
      ['foto/akustik-cort-ad810-bks-4.webp','Kepala dan leher gitar Cort AD810 BKS tampak depan'],
      ['foto/akustik-cort-ad810-bks-5.webp','Kepala gitar Cort AD810 BKS tampak belakang dengan tuning pegs']
    ],
    'akustik-cort-earth60':[
      ['foto/akustik-cort-earth60-1.webp','Cort Earth60 tampak depan keseluruhan'],
      ['foto/akustik-cort-earth60-2.webp','Badan gitar Cort Earth60 dari sudut miring'],
      ['foto/akustik-cort-earth60-3.webp','Kepala gitar Cort Earth60 tampak depan dengan tuning pegs'],
      ['foto/akustik-cort-earth60-4.webp','Nut dan senar di leher gitar Cort Earth60'],
      ['foto/akustik-cort-earth60-5.webp','Bridge gitar Cort Earth60']
    ],
    'akustik-fender-cd-60s-natural':[
      ['foto/akustik-fender-cd-60s-natural-1.webp','Fender CD-60S Natural tampak depan keseluruhan'],
      ['foto/akustik-fender-cd-60s-natural-2.webp','Kepala dan leher gitar Fender CD-60S Natural tampak depan'],
      ['foto/akustik-fender-cd-60s-natural-3.webp','Kepala gitar Fender CD-60S Natural tampak belakang dengan tuning pegs'],
      ['foto/akustik-fender-cd-60s-natural-4.webp','Bagian belakang badan dan leher gitar Fender CD-60S Natural']
    ],
    'akustik-fender-cd-60s-black':[
      ['foto/akustik-fender-cd-60s-black-1.webp','Fender CD-60S Black tampak depan keseluruhan'],
      ['foto/akustik-fender-cd-60s-black-2.webp','Badan gitar Fender CD-60S Black warna hitam dari depan'],
      ['foto/akustik-fender-cd-60s-black-3.webp','Kepala dan leher gitar Fender CD-60S Black tampak depan'],
      ['foto/akustik-fender-cd-60s-black-4.webp','Kepala gitar Fender CD-60S Black tampak belakang dengan tuning pegs']
    ],
    'akustik-fender-cd-60s-all-mahogany':[
      ['foto/akustik-fender-cd-60s-all-mahogany-1.webp','Fender CD-60S All-Mahogany tampak depan keseluruhan'],
      ['foto/akustik-fender-cd-60s-all-mahogany-2.webp','Badan dan leher gitar Fender CD-60S All-Mahogany'],
      ['foto/akustik-fender-cd-60s-all-mahogany-3.webp','Kepala gitar Fender CD-60S All-Mahogany tampak depan dengan tuning pegs'],
      ['foto/akustik-fender-cd-60s-all-mahogany-4.webp','Kepala gitar Fender CD-60S All-Mahogany tampak belakang']
    ],
    'akustik-elektrik-yamaha-apx600-nt':[
      ['foto/akustik-elektrik-yamaha-apx600-nt-1.webp','Yamaha APX600 NT tampak depan keseluruhan'],
      ['foto/akustik-elektrik-yamaha-apx600-nt-2.webp','Badan dan soundhole Yamaha APX600 NT'],
      ['foto/akustik-elektrik-yamaha-apx600-nt-3.webp','Yamaha APX600 NT tampak belakang keseluruhan']
    ],
    'akustik-elektrik-yamaha-apx600-bl':[
      ['foto/akustik-elektrik-yamaha-apx600-bl-1.webp','Yamaha APX600 BL tampak depan keseluruhan'],
      ['foto/akustik-elektrik-yamaha-apx600-bl-2.webp','Kepala gitar Yamaha APX600 BL tampak depan'],
      ['foto/akustik-elektrik-yamaha-apx600-bl-3.webp','Bagian belakang badan dan leher gitar Yamaha APX600 BL'],
      ['foto/akustik-elektrik-yamaha-apx600-bl-4.webp','Gitar akustik elektrik hitam dengan cutaway dari sudut miring']
    ],
    'akustik-elektrik-yamaha-fgx800c':[
      ['foto/akustik-elektrik-yamaha-fgx800c-1.webp','Badan gitar Yamaha FGX800C dari depan dengan cutaway'],
      ['foto/akustik-elektrik-yamaha-fgx800c-2.webp','Yamaha FGX800C tampak belakang keseluruhan'],
      ['foto/akustik-elektrik-yamaha-fgx800c-3.webp','Kepala gitar Yamaha FGX800C tampak depan'],
      ['foto/akustik-elektrik-yamaha-fgx800c-4.webp','Gitar akustik elektrik Yamaha dengan cutaway tampak depan keseluruhan']
    ],
    'akustik-elektrik-cort-ad810e-op':[
      ['foto/akustik-elektrik-cort-ad810e-op-1.webp','Cort AD810E OP tampak depan keseluruhan'],
      ['foto/akustik-elektrik-cort-ad810e-op-2.webp','Cort AD810E OP dari sudut miring'],
      ['foto/akustik-elektrik-cort-ad810e-op-3.webp','Badan gitar Cort AD810E OP dengan preamp di sisi badan'],
      ['foto/akustik-elektrik-cort-ad810e-op-4.webp','Preamp Cort CE304T dengan kontrol tuner, volume, bass, middle, dan treble']
    ],
    'akustik-elektrik-cort-ad810e-bks':[
      ['foto/akustik-elektrik-cort-ad810e-bks-1.webp','Cort AD810E BKS tampak depan keseluruhan'],
      ['foto/akustik-elektrik-cort-ad810e-bks-2.webp','Gitar akustik elektrik hitam dari sudut miring'],
      ['foto/akustik-elektrik-cort-ad810e-bks-3.webp','Kepala gitar Cort AD810E BKS tampak depan dengan tuning pegs'],
      ['foto/akustik-elektrik-cort-ad810e-bks-4.webp','Badan dan leher gitar akustik elektrik hitam']
    ],
    'akustik-elektrik-cort-earth60ce':[
      ['foto/akustik-elektrik-cort-earth60ce-1.webp','Cort Earth60CE tampak depan keseluruhan'],
      ['foto/akustik-elektrik-cort-earth60ce-2.webp','Badan gitar Cort Earth60CE dengan cutaway dan preamp'],
      ['foto/akustik-elektrik-cort-earth60ce-3.webp','Cort Earth60CE tampak belakang keseluruhan'],
      ['foto/akustik-elektrik-cort-earth60ce-4.webp','Gitar akustik Cort dari sudut miring']
    ],
    'akustik-elektrik-fender-cd-60sce-natural':[
      ['foto/akustik-elektrik-fender-cd-60sce-natural-1.webp','Fender CD-60SCE Natural tampak depan keseluruhan'],
      ['foto/akustik-elektrik-fender-cd-60sce-natural-2.webp','Badan gitar Fender CD-60SCE Natural dengan cutaway dari depan'],
      ['foto/akustik-elektrik-fender-cd-60sce-natural-3.webp','Bagian belakang badan Fender CD-60SCE Natural'],
      ['foto/akustik-elektrik-fender-cd-60sce-natural-4.webp','Gitar akustik elektrik Fender dengan cutaway dari sudut miring']
    ],
    'akustik-elektrik-fender-cd-60sce-black':[
      ['foto/akustik-elektrik-fender-cd-60sce-black-1.webp','Fender CD-60SCE Black tampak depan keseluruhan'],
      ['foto/akustik-elektrik-fender-cd-60sce-black-2.webp','Preamp Fishman dengan tuner, bass, volume, dan treble pada Fender CD-60SCE Black'],
      ['foto/akustik-elektrik-fender-cd-60sce-black-3.webp','Kepala dan leher gitar Fender CD-60SCE Black tampak depan'],
      ['foto/akustik-elektrik-fender-cd-60sce-black-4.webp','Fender CD-60SCE Black tampak belakang keseluruhan']
    ],
    'akustik-elektrik-fender-cd-60sce-all-mahogany':[
      ['foto/akustik-elektrik-fender-cd-60sce-all-mahogany-1.webp','Fender CD-60SCE All-Mahogany tampak depan keseluruhan'],
      ['foto/akustik-elektrik-fender-cd-60sce-all-mahogany-2.webp','Badan gitar Fender CD-60SCE All-Mahogany dari sudut miring dengan cutaway'],
      ['foto/akustik-elektrik-fender-cd-60sce-all-mahogany-3.webp','Fender CD-60SCE All-Mahogany tampak horizontal'],
      ['foto/akustik-elektrik-fender-cd-60sce-all-mahogany-4.webp','Fender CD-60SCE All-Mahogany tampak belakang keseluruhan']
    ],
    'klasik-yamaha-c40ii':[
      ['foto/klasik-yamaha-c40ii-1.webp','Yamaha C40II tampak depan keseluruhan'],
      ['foto/klasik-yamaha-c40ii-2.webp','Badan gitar Yamaha C40II dari sudut miring dengan leher dan kepala gitar'],
      ['foto/klasik-yamaha-c40ii-3.webp','Badan atas Yamaha C40II dengan soundhole dan bridge dari depan'],
      ['foto/klasik-yamaha-c40ii-4.webp','Soundhole dan bridge gitar klasik Yamaha C40II']
    ],
    'klasik-yamaha-c40blii':[
      ['foto/klasik-yamaha-c40blii-1.webp','Yamaha C40BLII hitam tampak depan keseluruhan'],
      ['foto/klasik-yamaha-c40blii-2.webp','Badan gitar Yamaha C40BLII hitam dari sudut miring'],
      ['foto/klasik-yamaha-c40blii-3.webp','Badan dan leher Yamaha C40BLII hitam dari atas'],
      ['foto/klasik-yamaha-c40blii-4.webp','Soundhole dan fretboard gitar klasik Yamaha C40BLII'],
      ['foto/klasik-yamaha-c40blii-5.webp','Kepala dan leher gitar Yamaha C40BLII tampak depan']
    ],
    'klasik-yamaha-c70':[
      ['foto/klasik-yamaha-c70-1.webp','Yamaha C70 tampak depan keseluruhan'],
      ['foto/klasik-yamaha-c70-2.webp','Yamaha C70 dari sudut miring dengan kepala gitar'],
      ['foto/klasik-yamaha-c70-3.webp','Kepala gitar Yamaha C70 tampak depan dengan tuning pegs'],
      ['foto/klasik-yamaha-c70-4.webp','Leher, fretboard, dan soundhole Yamaha C70']
    ],
    'klasik-cordoba-c5':[
      ['foto/klasik-cordoba-c5-1.webp','Córdoba C5 tampak depan keseluruhan'],
      ['foto/klasik-cordoba-c5-2.webp','Córdoba C5 dari sudut miring dengan leher dan kepala gitar'],
      ['foto/klasik-cordoba-c5-3.webp','Badan gitar Córdoba C5 dengan soundhole dan bridge dari sudut miring'],
      ['foto/klasik-cordoba-c5-4.webp','Soundhole dengan rosette dan bridge Córdoba C5']
    ],
    'klasik-cordoba-c5-ce':[
      ['foto/klasik-cordoba-c5-ce-1.webp','Córdoba C5-CE tampak depan keseluruhan dengan cutaway'],
      ['foto/klasik-cordoba-c5-ce-2.webp','Córdoba C5-CE dari sudut miring dengan preamp di sisi badan'],
      ['foto/klasik-cordoba-c5-ce-3.webp','Leher dan cutaway Córdoba C5-CE'],
      ['foto/klasik-cordoba-c5-ce-4.webp','Badan gitar Córdoba C5-CE dengan cutaway, soundhole, dan bridge']
    ],
    'klasik-cordoba-c5-ce-sp':[
      ['foto/klasik-cordoba-c5-ce-sp-1.webp','Córdoba C5-CE SP tampak depan keseluruhan dengan cutaway dan preamp'],
      ['foto/klasik-cordoba-c5-ce-sp-2.webp','Córdoba C5-CE SP dengan top spruce dan cutaway'],
      ['foto/klasik-cordoba-c5-ce-sp-3.webp','Badan gitar Córdoba C5-CE SP dari depan dengan cutaway'],
      ['foto/klasik-cordoba-c5-ce-sp-4.webp','Kepala gitar Córdoba C5-CE SP tampak depan dengan tuning pegs']
    ],
    'elektrik-yamaha-pac012':[
      ['foto/elektrik-yamaha-pac012-1.webp','Yamaha Pacifica PAC012 hitam tampak depan keseluruhan'],
      ['foto/elektrik-yamaha-pac012-2.webp','Yamaha Pacifica PAC012 hitam dari sudut miring'],
      ['foto/elektrik-yamaha-pac012-3.webp','Yamaha Pacifica PAC012 hitam tampak miring keseluruhan'],
      ['foto/elektrik-yamaha-pac012-4.webp','Badan Yamaha Pacifica PAC012 dengan pickguard putih, pickup HSS, dan bridge']
    ],
    'elektrik-yamaha-pac112v':[
      ['foto/elektrik-yamaha-pac112v-1.webp','Yamaha Pacifica PAC112V Old Violin Sunburst tampak depan keseluruhan'],
      ['foto/elektrik-yamaha-pac112v-2.webp','Yamaha Pacifica PAC112V tampak miring keseluruhan'],
      ['foto/elektrik-yamaha-pac112v-3.webp','Yamaha Pacifica PAC112V dari sudut miring'],
      ['foto/elektrik-yamaha-pac112v-4.webp','Badan Yamaha Pacifica PAC112V dengan pickguard putih, pickup HSS, dan bridge']
    ],
    'elektrik-yamaha-pac112vm':[
      ['foto/elektrik-yamaha-pac112vm-1.webp','Yamaha Pacifica PAC112VM Ice Blue tampak depan keseluruhan'],
      ['foto/elektrik-yamaha-pac112vm-2.webp','Yamaha Pacifica PAC112VM tampak miring keseluruhan dengan fretboard maple'],
      ['foto/elektrik-yamaha-pac112vm-3.webp','Yamaha Pacifica PAC112VM dari sudut miring'],
      ['foto/elektrik-yamaha-pac112vm-4.webp','Badan Yamaha Pacifica PAC112VM dengan pickguard putih dan pickup HSS']
    ],
    'elektrik-cort-g110':[
      ['foto/elektrik-cort-g110-1.webp','Cort G110 Open Pore Sunburst tampak depan keseluruhan'],
      ['foto/elektrik-cort-g110-2.webp','Cort G110 tampak belakang keseluruhan dengan leher dan tutup tremolo'],
      ['foto/elektrik-cort-g110-3.webp','Badan Cort G110 dengan pickguard tortoise dan pickup HSS dari samping'],
      ['foto/elektrik-cort-g110-4.webp','Badan Cort G110 dengan pickguard tortoise, pickup HSS, dan bridge'],
      ['foto/elektrik-cort-g110-5.webp','Kepala gitar Cort G110 dengan tuning pegs']
    ],
    'elektrik-cort-g250se':[
      ['foto/elektrik-cort-g250se-1.webp','Cort G250SE Ocean Blue Grey tampak depan keseluruhan'],
      ['foto/elektrik-cort-g250se-2.webp','Cort G250SE tampak belakang keseluruhan dengan leher roasted maple'],
      ['foto/elektrik-cort-g250se-3.webp','Cort G250SE tampak samping keseluruhan dengan pickguard hitam dan pickup humbucker'],
      ['foto/elektrik-cort-g250se-4.webp','Cort G250SE dari sudut miring'],
      ['foto/elektrik-cort-g250se-5.webp','Kepala gitar Cort G250SE dengan tuning pegs']
    ],
    'elektrik-cort-g250-spectrum':[
      ['foto/elektrik-cort-g250-spectrum-1.webp','Cort G250 Spectrum Metallic Purple tampak depan keseluruhan'],
      ['foto/elektrik-cort-g250-spectrum-2.webp','Cort G250 Spectrum tampak belakang keseluruhan dengan leher maple'],
      ['foto/elektrik-cort-g250-spectrum-3.webp','Cort G250 Spectrum tampak samping keseluruhan dengan dua pickup humbucker'],
      ['foto/elektrik-cort-g250-spectrum-4.webp','Badan Cort G250 Spectrum dengan dua pickup humbucker, bridge tremolo, dan kontrol'],
      ['foto/elektrik-cort-g250-spectrum-5.webp','Kepala gitar Cort G250 Spectrum dengan tuning pegs']
    ],
    'elektrik-fender-player-stratocaster':[
      ['foto/elektrik-fender-player-stratocaster-1.webp','Fender Player Stratocaster Tidepool tampak depan dengan fretboard maple'],
      ['foto/elektrik-fender-player-stratocaster-2.webp','Kepala gitar Fender Player Stratocaster dengan tuning pegs'],
      ['foto/elektrik-fender-player-stratocaster-3.webp','Fender Player Stratocaster dari sudut miring dengan leher maple dan pickguard'],
      ['foto/elektrik-fender-player-stratocaster-4.webp','Kepala gitar dan bagian belakang badan Fender Player Stratocaster Tidepool']
    ],
    'elektrik-fender-player-ii-stratocaster':[
      ['foto/elektrik-fender-player-ii-stratocaster-1.webp','Fender Player II Stratocaster Polar White tampak depan keseluruhan'],
      ['foto/elektrik-fender-player-ii-stratocaster-2.webp','Badan Fender Player II Stratocaster dengan pickguard hitam dan tiga pickup single-coil'],
      ['foto/elektrik-fender-player-ii-stratocaster-3.webp','Leher dengan fretboard rosewood dan badan atas Fender Player II Stratocaster'],
      ['foto/elektrik-fender-player-ii-stratocaster-4.webp','Pickguard hitam dan pickup Fender Player II Stratocaster Polar White']
    ],
    'elektrik-fender-player-ii-telecaster':[
      ['foto/elektrik-fender-player-ii-telecaster-1.webp','Fender Player II Telecaster Black tampak depan keseluruhan dengan fretboard maple'],
      ['foto/elektrik-fender-player-ii-telecaster-2.webp','Badan Fender Player II Telecaster dengan pickguard putih, bridge, dan kontrol'],
      ['foto/elektrik-fender-player-ii-telecaster-3.webp','Pickguard putih, pickup, dan bridge Fender Player II Telecaster dari samping'],
      ['foto/elektrik-fender-player-ii-telecaster-4.webp','Badan Fender Player II Telecaster Black dengan fretboard maple dari depan']
    ],
    'bass-yamaha-trbx174':[
      ['foto/bass-yamaha-trbx174-1.webp','Yamaha TRBX174 hitam tampak depan keseluruhan'],
      ['foto/bass-yamaha-trbx174-2.webp','Yamaha TRBX174 hitam tampak miring keseluruhan'],
      ['foto/bass-yamaha-trbx174-3.webp','Badan bass Yamaha TRBX174 dengan pickup, bridge, dan kontrol'],
      ['foto/bass-yamaha-trbx174-4.webp','Pickup, bridge, dan knob kontrol bass Yamaha TRBX174'],
      ['foto/bass-yamaha-trbx174-5.webp','Kepala bass Yamaha TRBX174 tampak depan dengan tuning pegs']
    ],
    'bass-yamaha-trbx174ew':[
      ['foto/bass-yamaha-trbx174ew-1.webp','Yamaha TRBX174EW Natural tampak depan keseluruhan'],
      ['foto/bass-yamaha-trbx174ew-2.webp','Yamaha TRBX174EW tampak miring keseluruhan dengan body exotic wood'],
      ['foto/bass-yamaha-trbx174ew-3.webp','Badan bass Yamaha TRBX174EW dengan pickup dan bridge'],
      ['foto/bass-yamaha-trbx174ew-4.webp','Yamaha TRBX174EW tampak belakang keseluruhan']
    ],
    'bass-yamaha-trbx304':[
      ['foto/bass-yamaha-trbx304-1.webp','Yamaha TRBX304 putih tampak depan keseluruhan'],
      ['foto/bass-yamaha-trbx304-2.webp','Yamaha TRBX304 putih tampak miring keseluruhan'],
      ['foto/bass-yamaha-trbx304-3.webp','Badan bass Yamaha TRBX304 dengan pickup, bridge, dan kontrol'],
      ['foto/bass-yamaha-trbx304-4.webp','Badan dan fretboard bass Yamaha TRBX304 dengan dua pickup'],
      ['foto/bass-yamaha-trbx304-5.webp','Yamaha TRBX304 putih tampak belakang keseluruhan']
    ],
    'bass-cort-action-pj-opb':[
      ['foto/bass-cort-action-pj-opb-1.webp','Cort Action PJ OPB tampak depan keseluruhan'],
      ['foto/bass-cort-action-pj-opb-2.webp','Cort Action PJ OPB tampak miring keseluruhan'],
      ['foto/bass-cort-action-pj-opb-3.webp','Badan bass Cort Action PJ OPB open pore hitam dengan pickup PJ, bridge, dan kontrol'],
      ['foto/bass-cort-action-pj-opb-4.webp','Cort Action PJ OPB tampak samping keseluruhan']
    ],
    'bass-cort-action-pj-opw':[
      ['foto/bass-cort-action-pj-opw-1.webp','Cort Action PJ OPW tampak depan keseluruhan'],
      ['foto/bass-cort-action-pj-opw-2.webp','Badan bass Cort Action PJ OPW open pore walnut dengan pickup PJ, bridge, dan kontrol'],
      ['foto/bass-cort-action-pj-opw-3.webp','Badan Cort Action PJ OPW dengan pickup PJ dan fretboard dari samping'],
      ['foto/bass-cort-action-pj-opw-4.webp','Cort Action PJ OPW tampak belakang keseluruhan']
    ],
    'bass-cort-action-bass-plus':[
      ['foto/bass-cort-action-bass-plus-1.webp','Cort Action Bass Plus hitam tampak depan keseluruhan'],
      ['foto/bass-cort-action-bass-plus-2.webp','Cort Action Bass Plus hitam tampak miring keseluruhan'],
      ['foto/bass-cort-action-bass-plus-3.webp','Badan bass Cort Action Bass Plus dengan pickup, bridge, dan kontrol'],
      ['foto/bass-cort-action-bass-plus-4.webp','Cort Action Bass Plus hitam tampak samping keseluruhan']
    ],
    'bass-squier-affinity-jazz-bass-black':[
      ['foto/bass-squier-affinity-jazz-bass-black-1.webp','Squier Affinity Jazz Bass Black tampak depan keseluruhan dengan fretboard maple'],
      ['foto/bass-squier-affinity-jazz-bass-black-2.webp','Squier Affinity Jazz Bass Black tampak miring keseluruhan'],
      ['foto/bass-squier-affinity-jazz-bass-black-3.webp','Badan Squier Affinity Jazz Bass Black dengan pickguard, pickup, dan bridge']
    ],
    'bass-squier-affinity-jazz-bass-3-color-sunburst':[
      ['foto/bass-squier-affinity-jazz-bass-3-color-sunburst-1.webp','Squier Affinity Jazz Bass 3-Color Sunburst tampak depan keseluruhan dengan fretboard maple'],
      ['foto/bass-squier-affinity-jazz-bass-3-color-sunburst-2.webp','Badan Squier Affinity Jazz Bass 3-Color Sunburst dengan pickguard putih, pickup, dan bridge'],
      ['foto/bass-squier-affinity-jazz-bass-3-color-sunburst-3.webp','Pickguard putih, pickup, dan kontrol Squier Affinity Jazz Bass 3-Color Sunburst'],
      ['foto/bass-squier-affinity-jazz-bass-3-color-sunburst-4.webp','Kepala bass dan bagian belakang leher Squier Affinity Jazz Bass 3-Color Sunburst']
    ],
    'bass-squier-affinity-jazz-bass-v':[
      ['foto/bass-squier-affinity-jazz-bass-v-1.webp','Squier Affinity Jazz Bass V 5 senar hitam tampak depan keseluruhan'],
      ['foto/bass-squier-affinity-jazz-bass-v-2.webp','Squier Affinity Jazz Bass V tampak miring keseluruhan'],
      ['foto/bass-squier-affinity-jazz-bass-v-3.webp','Badan Squier Affinity Jazz Bass V dengan pickguard putih, pickup, bridge 5 senar, dan kontrol'],
      ['foto/bass-squier-affinity-jazz-bass-v-4.webp','Kepala bass Squier Affinity Jazz Bass V dengan lima tuning pegs'],
      ['foto/bass-squier-affinity-jazz-bass-v-5.webp','Squier Affinity Jazz Bass V tampak belakang keseluruhan']
    ],
    'aksesoris-d-addario-ej16':[
      ['foto/aksesoris-d-addario-ej16-1.webp','Kemasan senar gitar akustik D\'Addario EJ16 Phosphor Bronze Light 012-053']
    ],
    'aksesoris-d-addario-pro-arte-ej45':[
      ['foto/aksesoris-d-addario-pro-arte-ej45-1.webp','Kemasan senar gitar klasik D\'Addario Pro-Arte EJ45 Normal Tension']
    ],
    'aksesoris-d-addario-exl170':[
      ['foto/aksesoris-d-addario-exl170-1.webp','Kemasan senar bass D\'Addario EXL170 Nickel Wound Regular Light 45-100']
    ],
    'aksesoris-d-addario-exl170-5':[
      ['foto/aksesoris-d-addario-exl170-5-1.webp','Kemasan senar bass 5 senar D\'Addario EXL170-5 Nickel Wound Regular Light 45-130']
    ],
    'aksesoris-elixir-nanoweb-16052':[
      ['foto/aksesoris-elixir-nanoweb-16052-1.webp','Kemasan senar gitar akustik Elixir Nanoweb 16052 Phosphor Bronze Light 012-053']
    ],
    'aksesoris-ernie-ball-super-slinky-2223':[
      ['foto/aksesoris-ernie-ball-super-slinky-2223-1.webp','Kemasan senar gitar elektrik Ernie Ball Super Slinky 2223 Nickel Wound 9-42']
    ],
    'aksesoris-jim-dunlop-tortex-0-73mm':[
      ['foto/aksesoris-jim-dunlop-tortex-0-73mm-1.webp','Pick Jim Dunlop Tortex Standard 0.73mm kuning dengan logo Tortex dan Dunlop'],
      ['foto/aksesoris-jim-dunlop-tortex-0-73mm-2.webp','Pick Jim Dunlop Tortex Standard 0.73mm kuning tampak belakang polos'],
      ['foto/aksesoris-jim-dunlop-tortex-0-73mm-3.webp','Pick Jim Dunlop Tortex Standard 0.73mm kuning dari sudut miring']
    ],
    'aksesoris-jim-dunlop-tortex-0-88mm':[
      ['foto/aksesoris-jim-dunlop-tortex-0-88mm-1.webp','Pick Jim Dunlop Tortex Standard 0.88mm hijau dengan logo Tortex dan Dunlop'],
      ['foto/aksesoris-jim-dunlop-tortex-0-88mm-2.webp','Pick Jim Dunlop Tortex Standard 0.88mm hijau tampak belakang polos'],
      ['foto/aksesoris-jim-dunlop-tortex-0-88mm-3.webp','Pick Jim Dunlop Tortex Standard 0.88mm hijau dari sudut miring']
    ],
    'aksesoris-jim-dunlop-tortex-1-0mm':[
      ['foto/aksesoris-jim-dunlop-tortex-1-0mm-1.webp','Pick Jim Dunlop Tortex Standard 1.0mm biru dengan logo Tortex dan Dunlop'],
      ['foto/aksesoris-jim-dunlop-tortex-1-0mm-2.webp','Pick Jim Dunlop Tortex Standard 1.0mm biru dari sudut miring']
    ],
    'aksesoris-jim-dunlop-jazz-iii':[
      ['foto/aksesoris-jim-dunlop-jazz-iii-1.webp','Pick Jim Dunlop Jazz III Nylon merah dengan logo Jazz III'],
      ['foto/aksesoris-jim-dunlop-jazz-iii-2.webp','Pick Jim Dunlop Jazz III Nylon merah tampak belakang dengan tulisan Jim Dunlop U.S.A.'],
      ['foto/aksesoris-jim-dunlop-jazz-iii-3.webp','Pick Jim Dunlop Jazz III Nylon hitam dengan logo Jazz III'],
      ['foto/aksesoris-jim-dunlop-jazz-iii-4.webp','Pick Jim Dunlop Jazz III Nylon hitam tampak belakang dengan tulisan Jim Dunlop U.S.A.'],
      ['foto/aksesoris-jim-dunlop-jazz-iii-5.webp','Pick Jim Dunlop Jazz III Nylon warna hitam dan merah']
    ],
    'aksesoris-fender-351-classic':[
      ['foto/aksesoris-fender-351-classic-1.webp','Pick Fender 351 Classic Celluloid Medium warna putih'],
      ['foto/aksesoris-fender-351-classic-2.webp','Pick Fender 351 Classic Celluloid Medium warna hitam'],
      ['foto/aksesoris-fender-351-classic-3.webp','Pick Fender 351 Classic Celluloid Medium warna confetti']
    ],
    'aksesoris-d-addario-eclipse-pw-ct-17':[
      ['foto/aksesoris-d-addario-eclipse-pw-ct-17-1.webp','Penyetem clip-on D\'Addario Eclipse PW-CT-17 dengan layar menyala biru'],
      ['foto/aksesoris-d-addario-eclipse-pw-ct-17-2.webp','Penyetem clip-on D\'Addario Eclipse PW-CT-17 dengan layar berwarna']
    ],
    'aksesoris-fender-flash-2-0':[
      ['foto/aksesoris-fender-flash-2-0-1.webp','Penyetem clip-on Fender Flash 2.0 dengan layar berwarna dari sudut miring'],
      ['foto/aksesoris-fender-flash-2-0-2.webp','Layar berwarna penyetem Fender Flash 2.0 tampak depan'],
      ['foto/aksesoris-fender-flash-2-0-3.webp','Penyetem clip-on Fender Flash 2.0 tampak samping dengan penjepit'],
      ['foto/aksesoris-fender-flash-2-0-4.webp','Bagian belakang penyetem Fender Flash 2.0 dengan tombol dan penjepit']
    ],
    'aksesoris-joyo-jt-01':[
      ['foto/aksesoris-joyo-jt-01-1.webp','Penyetem clip-on Joyo JT-01 hitam dari sudut miring'],
      ['foto/aksesoris-joyo-jt-01-2.webp','Penyetem clip-on Joyo JT-01 hitam tampak depan dengan penjepit'],
      ['foto/aksesoris-joyo-jt-01-3.webp','Sepasang penyetem clip-on Joyo JT-01 hitam'],
      ['foto/aksesoris-joyo-jt-01-4.webp','Penyetem clip-on Joyo dengan layar menyala hijau']
    ],
    'aksesoris-korg-pitchclip-2-pc-2':[
      ['foto/aksesoris-korg-pitchclip-2-pc-2-1.webp','Penyetem clip-on Korg Pitchclip 2 PC-2 dengan layar menyala'],
      ['foto/aksesoris-korg-pitchclip-2-pc-2-2.webp','Penyetem clip-on Korg Pitchclip 2 PC-2 dari sudut miring'],
      ['foto/aksesoris-korg-pitchclip-2-pc-2-3.webp','Penyetem Korg Pitchclip 2 PC-2 dengan indikator menyala'],
      ['foto/aksesoris-korg-pitchclip-2-pc-2-4.webp','Korg Pitchclip 2 PC-2 dengan tutup baterai terbuka']
    ],
    'aksesoris-aroma-at-101':[
      ['foto/aksesoris-aroma-at-101-1.webp','Penyetem clip-on Aroma AT-101 dengan layar menyala hijau'],
      ['foto/aksesoris-aroma-at-101-2.webp','Penyetem clip-on Aroma AT-101 dari sudut miring'],
      ['foto/aksesoris-aroma-at-101-3.webp','Layar menyala hijau penyetem Aroma AT-101'],
      ['foto/aksesoris-aroma-at-101-4.webp','Penyetem Aroma AT-101 dari empat sudut pandang termasuk tempat baterai'],
      ['foto/aksesoris-aroma-at-101-5.webp','Bagian belakang penyetem Aroma AT-101 dengan penjepit']
    ],
    'aksesoris-d-addario-pw-cgt-10':[
      ['foto/aksesoris-d-addario-pw-cgt-10-1.webp','Kemasan kabel instrumen D\'Addario Classic Series PW-CGT-10 panjang 10 ft'],
      ['foto/aksesoris-d-addario-pw-cgt-10-2.webp','Kabel instrumen D\'Addario Classic Series PW-CGT-10 hitam tergulung'],
      ['foto/aksesoris-d-addario-pw-cgt-10-3.webp','Dua konektor jack 1/4 inci kabel D\'Addario Classic Series'],
      ['foto/aksesoris-d-addario-pw-cgt-10-4.webp','Kabel instrumen D\'Addario hitam dengan dua konektor jack']
    ],
    'aksesoris-ernie-ball-p06046':[
      ['foto/aksesoris-ernie-ball-p06046-1.webp','Kemasan kabel instrumen Ernie Ball P06046 braided hitam panjang 10 ft, jack lurus ke siku'],
      ['foto/aksesoris-ernie-ball-p06046-2.webp','Kemasan kabel instrumen Ernie Ball braided 10 ft varian oranye dan hitam'],
      ['foto/aksesoris-ernie-ball-p06046-3.webp','Kemasan kabel instrumen Ernie Ball 10 ft varian putih'],
      ['foto/aksesoris-ernie-ball-p06046-4.webp','Kabel instrumen braided hitam dengan jack lurus dan jack siku'],
      ['foto/aksesoris-ernie-ball-p06046-5.webp','Kabel instrumen hitam tergulung dengan jack lurus dan jack siku']
    ],
    'aksesoris-fender-original-series':[
      ['foto/aksesoris-fender-original-series-1.webp','Kabel instrumen Fender Original Series 10 ft warna Daphne Blue tergulung'],
      ['foto/aksesoris-fender-original-series-2.webp','Konektor jack kabel Fender Original Series warna Fiesta Red dari dekat'],
      ['foto/aksesoris-fender-original-series-3.webp','Kabel instrumen Fender John 5 putih dengan konektor merah panjang 10 ft dalam kemasan'],
      ['foto/aksesoris-fender-original-series-4.webp','Dua kabel instrumen braided abu-abu dengan jack emas']
    ],
    'aksesoris-fender-fa610':[
      ['foto/aksesoris-fender-fa610-1.webp','Gig bag gitar akustik Fender FA610 tampak depan dengan saku dan tali selempang'],
      ['foto/aksesoris-fender-fa610-2.webp','Bagian dalam gig bag Fender FA610 dengan bantalan empuk'],
      ['foto/aksesoris-fender-fa610-3.webp','Gig bag Fender FA610 tampak belakang dengan tali ransel'],
      ['foto/aksesoris-fender-fa610-4.webp','Gig bag Fender FA610 tampak depan dengan logo Fender dan saku depan']
    ],
    'aksesoris-fender-fe610':[
      ['foto/aksesoris-fender-fe610-1.webp','Gig bag gitar elektrik Fender FE610 tampak depan dengan logo Fender dan saku depan'],
      ['foto/aksesoris-fender-fe610-2.webp','Gig bag Fender FE610 tampak belakang dengan tali ransel dan label Fender']
    ],
    'aksesoris-fender-fb610':[
      ['foto/aksesoris-fender-fb610-1.webp','Gig bag gitar bass Fender FB610 tampak belakang dengan tali ransel'],
      ['foto/aksesoris-fender-fb610-2.webp','Gig bag Fender FB610 tampak depan dengan logo Fender dan saku depan'],
      ['foto/aksesoris-fender-fb610-3.webp','Saku depan gig bag Fender FB610 dari dekat dengan logo Fender'],
      ['foto/aksesoris-fender-fb610-4.webp','Gig bag Fender FB610 tampak samping dengan tali selempang dan gesper'],
      ['foto/aksesoris-fender-fb610-5.webp','Bagian dalam gig bag Fender FB610 dengan bantalan empuk']
    ],
    'aksesoris-canare-gs-6':[
      ['foto/aksesoris-canare-gs-6-1.webp','Kabel instrumen Canare GS-6 hitam tergulung dengan jack lurus emas'],
      ['foto/aksesoris-canare-gs-6-2.webp','Kabel instrumen Canare GS-6 tergulung dengan konektor Neutrik emas dari dekat'],
      ['foto/aksesoris-canare-gs-6-3.webp','Kabel instrumen hitam dengan jack lurus berlapis emas dari dekat']
    ],
    'aksesoris-vox-vgs30':[
      ['foto/aksesoris-vox-vgs30-1.webp','Kabel instrumen Vox VGS30 dengan dua jack lurus warna biru dan hitam'],
      ['foto/aksesoris-vox-vgs30-2.webp','Kabel instrumen Vox VGS30 tergulung rapi sepanjang 3 meter'],
      ['foto/aksesoris-vox-vgs30-3.webp','Kemasan kabel instrumen Vox VGS30 dengan jack lurus dan jack bengkok'],
      ['foto/aksesoris-vox-vgs30-4.webp','Kabel instrumen Vox VGS30 dengan jack lurus dan jack bengkok warna biru'],
      ['foto/aksesoris-vox-vgs30-5.webp','Kabel instrumen Vox VGS30 tergulung sepanjang 3 meter tampak dari atas']
    ],
    'aksesoris-yamaha-ag-sc':[
      ['foto/aksesoris-yamaha-ag-sc-1.webp','Soft case gitar akustik Yamaha AG-SC tampak depan dengan saku dan tali selempang'],
      ['foto/aksesoris-yamaha-ag-sc-2.webp','Tali ransel dan jahitan soft case Yamaha AG-SC dari dekat'],
      ['foto/aksesoris-yamaha-ag-sc-3.webp','Soft case Yamaha AG-SC tampak samping dengan logo Yamaha']
    ],
    'aksesoris-yamaha-cg-sc':[
      ['foto/aksesoris-yamaha-cg-sc-1.webp','Soft case gitar klasik Yamaha CG-SC tampak depan dengan logo Yamaha'],
      ['foto/aksesoris-yamaha-cg-sc-2.webp','Tali ransel dan jahitan soft case Yamaha CG-SC dari dekat'],
      ['foto/aksesoris-yamaha-cg-sc-3.webp','Bagian dalam soft case Yamaha CG-SC dengan bantalan empuk']
    ]
  },
  ship:[
    {id:'reg',n:'Reguler',d:'2 sampai 4 hari',fee:75000},
    {id:'exp',n:'Express',d:'1 sampai 2 hari',fee:125000},
    {id:'amb',n:'Ambil di toko',d:'Siap dalam 1 hari',fee:0}
  ]
};
