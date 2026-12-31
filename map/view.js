"use strict";const FRAMES11={};
const WALKABLE11={"mask": "H4sIAAAAAAAC/+2dTYglSX7Yc9QjXdyXZVS0DdMXzUVUC10k44NsLXJ7ug0eBhbrVV12t2EFtdCCGLBRFRhvJnIfvEVPH2RRXpqZVB982apaqU8+lIvHQ1oYIcTsHOTewoc372DwocqbeSxwb71yfmdEZnz8//GV+apewEx3V+XLlxkRv/h/xj+CYN3Wbd3Wbd3Wbd3Wbd1uXdvYFrVH+Ju9c6do790T32IC+aIN8CNtQC6sLnr8L79RPtgW9r2+cY+69+N/e0/UZVvFd23xXlKzRwUviH4D9hVUz7SBeHjxBKI+s9H78buoYW6vffjevW3TtlVOw0cb/W/qPNLj9+49fpjP5+wv2cXZb7N/3rmX3+IbxV/z2f5rxafyW23U94uvRY3oo3olvMXBAvJFMfiR+FemT3sXpRfH/6N+sGgX+0LT+sYXp7NlcCLqsmhvO3u/6HJRXSp9Klib879oJ9B9Bcgox4jpIJ5A19ch76L04rezn9xFDXN77U4zufRbtHeWjxCJ+9/0Ihu0bKocz/LnnGW/v0qKvsv+kr1NNhhJ+SzR7pvrZfWZH2wvqoeOiUOqMnTS85MZbxoVX5e+nbmlKulflP/on54tNCdl/TVZR17lHQpoy6A7/gm+JydnC8V8Rb8CnCp2mHSoylaZUqzOmY75KPvJt4UrhpyqSNQj+Maj6m42aBU4y+z5sm8raCm+tlgtSfss0V4hn6oHck5VXM2pRNA5CbtwEuACDaeK9C8izG1DzSlZrXKIBVG/QzMlRfxleHH7coalKmGWBQBV+SJftVZO52Qx7xFdPsl+8mRP/HYECa9Fqu5nD1WBU6ocNEa9f9L/AFIVmlBVzCki6JyQxYZA1EQTql5ksjx7mzcL7UlpY0xRCuBk++xnJ1Jod+2ogBKqWLEAoCpRK5y8fslZLPWuisUBqYp7HFmmCj9unR7gTaO4XK0W0tkWX9ul6vNclrOiA6kD2hjTBINU9qyhXNFED88cQVVHRwdSRThzICcmt1BoigqjpRFnSXl50rLoiaow7ksOHarKzgJSVemN+lQlsM5JAtdU3b9cACXxROCDij2KqglQycxVK0QT3JVPVdKXNTKq0pIQDlXFXFt27Kq4HPQpdeO4/sMjVRGnD796O6vBqVaWFqM092HUv7w4zRaLzewf+6d/VbxJCKRK27SKUeoxcU5VDFjqJ9TMI8gx5azs2qKqZSpbzmfXzhufqmh7gaGKlBaYiCpWN4n2WKN/MKr4ozQt+Sj/moFUyaPTWWm4hKXUz/0GtQ/wPxaLRg7o4rZT1WI16a3kIXJME4AVARBVk8cP3/vRgsbw5WwgqpCe9coCE1EluFtMdQyYKtAKpq1PZNJn//jBB3fuPD8+zv+a/VfIo+wvh8cP/lv20+yXz4o/nj3Pr8vas3+U/7xoM/dUceeRF6q63xwLDJOJQDPqG11yqkKh0xIuqnJbinXGhyib3zpVlOVjYFepqUoCFFXnLvskCcyahga40Q98b/DNkFj8iHMfVCWm2kOIoyq6XJiJqtI90fGo5GzPh6HqRSYQ8k48wVFFd9uXZRBcQVUmeUIcVbsu+4T4pyoWLUiE3wOEHx/2QBXhy85esoPQPOoJqxijRfC+JlEixXuNg8UwVH1eWRcHOKoo2//s61LuKqjKdOdSE5+XSM7VUeDLxapTFRpQBVUAvVG1VClUlHlE9Knq51TIRNWHD3+0MFEs3Uyk+3uLwgMc6+dWVHI3FLj0K6rCIuZRqOFUtHgwb4Ufqpg1m0PVy5mYqiQwoio95iz5RlRldtQCah6F4DHtWc/c9ItEJKW+lgUM3S3L7VNLvBWhCVWt+OJK4iiTZ4vOKzZS/oZTJbI/2Qg6nyoD59Knh0XQ4MouVer4RTvEXRUwbuOXGv4/vqgqfOiFmxnnordjll+pqWKfTY8qTGuk/GBUheOgKhZSxdd5YFR9OxMaXKPCLVWS/o3b+KWOmpYAc/yS4MQPVU0ykskw9aLApg+1+2YwDbCUk7kW+oizQ+XxnTt3fi1/il99WO9zevyQ2vFUNzZexU2LFFAV9lx6XKoS8cKWHs+kw3Xw5DLPIXyRp737p6qUFx1hxVu8EWoay+i37lFEZV1/NG2ve3PttyVS+UN7XkJJIlTI6BXFp3hy3UQRi533w7R5zznvge4WWlSjoFEJVnkM4nWZxUhENtBUQRU13yb94B+TTCXoG8Jut+GnAUbbX/d1QBhVvTvGuP6d9ieR4ZiWzrGtUkp9wXRxQt/dqYMLYUlQG1+mzDts8b267HMXn1qC+ozvlvUZBa6W+JDa33G2qBJ++1TdZRW0NoT0kxIdItLhYgVV+QNMmMwyHlUCp1cFzEK6WsZCsx9GVWK0zlVPxwqrGCrjVGzlzi7m9fPe9I0SmKqoGx3q5x4ueJpc4dmDvBV/D6LPKHC1xJf7TesxTBrVFkIVaX+hT1VvtvOoSsCmLYHuBAJTRaxoD5xYXQMOJyaVag73J//+RwNCpaBKU3jCP8Xfg+gzCkzo+9Wup7CxYzrcvE/tZmKoeh9DVajcSSCYxQS8G4Fz5ZVdqja0pi1rPxYcNZ4zTkxqiUiEoJOBEg9ZSfpUuW/p+eEMQ5VtJZnhunY9FYpKYcd0qLq/0yhcO1QEovrFyxmMKjpavgD7I+ciBRCWWiHOKNCjSm+O0CrgQZmi14wARzlF7BJOj6iVw0uodwCqoPYPbzUKtR7JgsXVIFuF03pUxYSRUHEDSen9m8KoQtjizE4euAKI2nbhkypqbCcLATTKJCjRW7T7Pfw7KMBUGU1TWBzv4vSbnI6lJ9SWSlOi+DSvE5M2vvDy1Ukrjb5dPEWbKxIWyY6N0kH68SpiW/qTEVKVHOImSS2sJLsIl4HOSEbbZ4OSBKXKSDkFyWBA/1WEAXrMwvpEqVhxgdhmGQr649+5lxfayJ6izRXJ//azgHbIZ7w5pUqU9ta7d3o680YVwepaRLkzd2BXgzOqXlR7xg3mAmiOI9RmL21ZV3LcKmqv1C7OpJtBWou0cu9V0fLNVs+eb7qkagnNbiGtKtqJ1nO1DxBV3HBVrmtgRzBU7nanVnOgMqinM/qm6tMq3zy+vl2ttauYuEDY9Usr8wWdUBXtbcGoitokj25qxlSXqkSQ6gFUZ9rMD/VKmqk59eVAZVBPZ3RHJH9+3C+rUOo5Utr4g9wug17n1AMp7dKL01Kdym2Bq+GpEnEFs6u+LFI/tG0wUaoH8MUwTrlsbSNNRvybBWAAlZdJPn8UBCczL1TVlcu+OtbguFkQFXYZ9DonNJ2+vpilb1+f512a/UlzXUBe/G/nrwstL69ay44ajKowaAug21J0eVzxtg/20wA/zt5jOKqQRm+0/TOYF8RESlVMOdhyL/eshzrP3CxLivUJep2LFga/zEs//bLo0iT4v8G05Cz/XxL85PDoJ8FPTmZJHejpzgkYVdGeC7dUn6s5Z371IcjDQqFwr5seVaHRbnWpjgJUlEws85op+/VhFBlLOs/cGify9Ql6HbKnSvGq0Jajyyd7i/x/uRiJzr6bu8x/Wf4vDnMn+kfB+8EvnsLzgXyG0TtcvVn0x0qUXHv51dHUIlVm3iapjhK59mO1TNkXVoPnVlj34pVLNk4zyLjOECv+V8KWcXb/8uugODRkdFSxXHEtCmFybch5ND2qXhhbw0AdxYmDj2HKurAKoYll429F79daV7OKarpCou///fGD33klsBxAVKUuyzk2XPHNdCJOWV9YoupT4wUeqKPwF0gjF1eHqcC2w4JbAHdcQSS4QsEbZ11XSLl/Kt3Mi9POtKhybC6WXAl8XwSzUOpRdX/b0yzhq5mJPgh9pmgdcECP9BhbYzoz/aI5t6van0+rhYzVQtQVU2PeUmxblZF4QwiwjJehXXVtaxu41mhf2WOK0gEHTncfW2vWNKZfNF0hy8ym2griqr7xyREjB9XFOGPafVK3I54wLX5vfWYSupaDSvcwourpQJOwGm3sSiVgitIBw9W0fzwsY3MLg5ZnVC9q8+V3GYOWIKhKBFsHa9qOHKj1VKgMoswbUdXZ7waN/Nuwo3O7FeeVEjPV6oADp7uPV2jZ6Je0Slwvj4v8DpNdgaGKCNT3RPBz58qhTaoySDqnZp3LFwib6lWxeGJ8+1KmvBxqcJOajj1Tmk77pRsvd7zTszTUpypW/XyApk9VD5J8rTjsnYfdFgaKtF0cffsNuXgqmHKgMNxsfHSyWpay2a4+UvAWUDW/5uRfl1d1uFr2NXL0Qpetcr8wqNoFYCoI1m4KgX7BxUcn9zJTobZy02TB0Qx5u5duHVXFhn0BVZ1lnyNU2oUOGNVLgj/7C31zGcTUWgcUadq6qctSn2Jv3kwRVIU3lCpODUL6qkO5LGr7lp/w25NlWTf+QNdcBjK11gFBbgonqS7M8b9iqhozgFuu9aZQ1TOTqKvkXDVjw7e0ehF9/YxDOFNrHRBoG11Zv2lIb6SXFVyfcqfjzaJKfhW98ndd6oqxCW1lzaGYWuuAENH1/X94Zf+muc9aTVW7BBN+4tAtoIoWVwlO9lgqvYBkaq0DQprtOrdNHUdMznrYbl2kg7KrTtULUAkM6gQBsexxlXmHZ2rUOiCVpQNqrlLJLNe5Tc+FZ0tJpqVg2QVQ5avGiRZVn5c9kYpPOwEXQYYvfueIMmlaTI14E1Qx+8Ygd6uhNDmepGNCy85mw40NgKqlp5VTi6r75ZYSwp4Go3VuiOq0xhbdHfCk12RqvJug8FA5VmeXlhagUHy2FJ6qUP2BaNfPGIO2jQikELtlF3duSCN5VHnvDbrQDE9tpiYj3QSl+UKtYdtXH8tf1T/Ha0Ww40kA99mt9zNZoErkcefIWu9U8aJ+IG+F4tyQcgibAWwWDaLw1baV2EEdcuOY0hJUrLhKBL9KzO1JA0OlmBAPPnj2vKmuaaqdk9F6K94A7EAgVZSnOj/+kB3AtnCJzdl885gygKrBiggcM8R8AhoEsBLrNu9oqYLt2YdRRS2BCaCKLs3GzC9TH/70s9E61ZMgMMVKdMwOiir+oHzy7w4Wltbzm0uVoIs0qeIlRMbF3J86sIUN5NTXxikD7rbmExOqgsJ6tULVUnAI5/R6TZXek1ilaql0tuW2MLacjpHuZx53PnfmsTWjSnigNJoqvoPCYJPwmiqbVEW7ECMGV+dfmylbKdnuPLbhGKgSimIDnxqWqvRC5a28zVQBfa6ILY76TFlzUrjz2Kr383mgSqnoaWjASKpeFF6bQwqsnv/RhCq7WRcDU2UhSD8CpvzGPgagKuTE6plpqGFfId/rh42pWIPV8z+aUGU368IaVZyKbryNZrHUBsYvefpMfWtFjp8zo2puy67qtR16TmvYVwbvVYLVs4ZNqLKbdWGNqkSWAFSW1eFkbrQ2cHp+MkMvefpMffg3q7Kfyoiqate2C6qYQKOGBmzo3DxW1b9FvpRVHV6Lqhf1G1HpRr3ant1CT0WlZO4B24WAKuQ5bskz0f2+XpnS58RUAXRElWe7CgDWinsrPqqFP1Vmk1A84eqKlwKqkOeYBUOfqQ0rzvQ1VRh3hgOqenvOV5uqgyf1jKSU0bq2J36yasU89JlatfM5Qj9UmZ234deuEmyJE81lp0eJWKMqboQ+JVv0j8HT0GhNmJqs2PkcRq51IVX7dEZridiXXOdyz0vL3WTQH0OlTmiHqhgwl/2fca5LlTrvyF0zYGoyljNvECEFk+kH37sUCfK2lsHL7uOAsruUOqE/qqLtxYpQlQymuRow9Qd//mosEmgJV5kMpl+Z1wncu8Q3NbOfUl2fnxIHW5dC1fTwR5V0MgGDv50LFZ/TpYoMZJ+YyKkvXNTd0tXrpGovsxmNmM45a6eDYkKlyo2No6AKvJOFujAfnCN5T+hSFQ5in5gwdbawW4jVxdtR5zK1pvh4qBKESvWyfUZBFbi0dXt+az0FZYXudKnSDZqZ5FuZ+Cjyzhv7OTqJJhQ+qCrHrduDpUsi0cr2cU2Vo/KOCdf9aM0HqGtPdEVuCtZsvfn9fBW4Us2z2NS1boOqhhyOqlRugNEri+qaKm76hc1Bip1Qleo8dS1y24kbgjRbr7705TAGmIAqA9f63AJVSbUbv97RSrvMd4pv0Iuo26GKlkgElNc0cqpCk7nXTlyIXuY5PjVQ4kUomO3a868CwYyqMsDbhnlpl3nhD9SU7KEVqqiH4Z/YbRssAlExDagymnsWz0mUO9OfjcaZru6THctUQT8fq72V7drXS6PQlOxFXijTHpmpgAkk/8JYzSeq+w5hV/n1UUx+PuKCtGqlaBRUKWMC+QJppZgtMaOK4DLU9Hws9LfEVql64az0iXXdL1sQgSJRnmGTeqhhPjhVBk4aK8VszajiK4CBsMSR5tEzWlRxJ1fndT/3ZsubMIUMTiXwsN6hqxMDBqYKo8p15oko5ovyaEXbjza2RWph7zdbHUGUICWxpgFDIL77LlXcydUZlvuZDuDD+WzEFNZJIc+6Bk3sQ1PYBFRp2/VzHFWIeZYCi0oRnM1FYmGfxHy7THjQjqstCiQAGFZdqriZiPw8wOkNYkrlijRxAx+CQQvbDWpFW1wbudZr1ceuXVWLtTlsrUJpDOTF8enri3bjRrZ2/zbwGbEKoA2qYtveCuI4DdAzU36CK00THNgh2i6t+e37FcSbQJmGdOFC9v8i01nI3SD4JTUNs7X7t4BUJfaWjOGoipxuqRgZU9apQsp529/eMVM0+4syFmyV7iXvB2+esFthPwLC4UkBZL5HaFiN0bM+Oqbsz2vUUAuVG0s5CcBBmXWCPZSxkFgyB0husjNbYc8+NqTKsgLIfs/UOlWjOnvULVPWqYIOdZnFfhQ4aFgMWN95x6zGbLBnTtPqWJjhHO6tAK48scuZEFukaq5en851j/ozYsrdTg/LVMVD8qQ321jfeSfYgzGfEhzcQKp8mVXOqKoWWun6tEs5VFOEi9nktCaXO758UlUA5ZAnrdnWi09p9zV/xgmTM4BUeTGr8u0VBKJHa1AVA9Yn+pcEvC6NUvnzSJVzAaVPVcLxW+rZAPwZt1TNvXgEfvW8ZAeBiFoNqpCGbvvC8aoy5YuqJPDXkFS1GxSa/XBNJDg9wuj7/Bkn3JAPoyrR1ApwqQx5ir6+GFLMqSlylQO+oQFTH/70lVu3pB+qyHipalW+Zj9cEwnGbQlC7oOHUaWnADI+F5nkFdZotkhVrDkhY2dy6mvX3v5bT1Vj9558sznRee/sqyINAmdkeaVKrgAyPpdEsjQQTo1mGbTuqQrV64ax409Z0GdNlR2qOgm4OmWHNamS2h2afnVmOZBVZKNCc9Tji4tL6nvW4bqDIoRvxpSfUk9rqri+P536OppUSZXMxFNiRfs8E2lKir5nfQxB38BXLbI1VdZMfk2qpLPOV2JFqXpNlEle9oyvvos4azOnTPmr77ymSmjVYzfYO7CrNBVArQ3MICPSJlW9KpHq1zJhyuNhibYz8UZAlW65vN7OKmxA2AFVmgrg0pmPS5+qDukZUke4xcJQTn3h8fSEJFhVqjaEtVamevKp9qdrb1t1QJWmAujOx6VPVYf0BCmCjX0Uocc672RlqRIXS4lRq8q0K5q0aybapwqmAKYeq60w7zjBOAo7pBMUVRb8fu7qO/eX4ZtAVQh5BsHUC4O/m+nYF36ogimASXAy806VzLEB6QgMVWP1+1Vzql2GK0ux2ea9ylR19+nHCqHEIPR/7Jkg9qmCKYAk8GcyhGrnu22qDJnSD1DJdvbQc6pdhutV8LfcUuUKXvabILF8kVpt8WA1f1TF3ate+hJWeYy2N027eoBNqgZjCrCzpzen6pe665YqV/DiqRKr1daKalmnSmhWzXs3Gup0UK4eoE9Vd3UwZOpb//n5zOF49uaUJ6pcfQ2eKpkb2lIVSOtUJTAPYBgMXMe4K+/7HdEPoAnE8NSmnPoi+Ocmjj/8qWFrqsy9E5ao2hcq7jAFsNDKFtcjav2OSHrdQZSvZq77hcF3TBx/a6pEz2Cg3qXYT+rmAYoUd28VK9xS9WWxzxhP1dJoelg4LHFNlegZFAf+ppLMsxCrGBpSFev51ZWOX/+NCXUcfLfYZ4ynyuB0MzuZ6WuqRM8gOPC3/WQsBA290slGgTllvPz3pooqs8zaXIFy4sNQi/9ob4t6rbwfw+BLqZ+Q2wnhoEytAFUfOaUqlDiS5Gxw/OpEW8GSjEJdC2gqkUNgqmBJ4EeBI4c7xLtDcRWXo/Cz4ARLlaaw+gNbWbRjp+rgY6dUdbvfaInWD2BJRiHp/pAAYHmqqwC2dv6UJc1KCAHm3Wm4ag6qeIOlSktYffhfgpdAmXusaJsjpaq2t2OnuRUDH+4HoYroULWLUAApGyqlksFfzljSfIa1Kq4EhcsgVOGF1eTs4+BPznSGSzdraACqmiV6OKo8muy2qco95lvArJ7zNhfwaV9sN9suvOVgtFzhctjm1wbCKrenIrBNtbJUkeGpAhdKN8fPNlUCsuaCeHH9njv9EOyRHeVYhyuRPs2bEb29ujhhhcyiXVOlT5VsWw0T8Tc/p8AFVTVZLVpcBZBQtLE1aF+zuwNHE+pit5SIyr+EOEG1psoTVTIf4JImznxXmyuqWKE1F3z1wVcXPCP7x/JEO5RL3ab6GLY0SRLgwcJKwhSVes54a1aWqnB4qqQzlSbOfFebpM66jKoN9vxJBVn9hPF80jy4c+c5LL/HQCCTF3Z1Q0htFpiw+vAfXon9fEedt69V/ZWlqq7tthiSKh8HPXNmwLwRiLGcKk2lrF6CkclyBsKKfO5ffwQJqzdfiyJovPyVWtXXoUphfHuKV2lKW+w3hbKHsJaTDll++8c8FjvLLVKlSRMrrBIdkUXuC5/J3boVQpQ/oZ7Bo6pW9XWoUhjfN4uqzooWa0Qt3TriLVBlShPzdaGOyIoW4ql/NZCwmmB2JVdHFFcIIufkvHzR+PZQJU8ukaqAHYy61cssqY/6VDW2Noamd1UqYLRj1cXurtKKYuqonOkEbjYoWul6VRSvutFUdRbiRKYCFjI99yiUeHWTcROU+sgmwVA84qkyEk13lSogcWcipXalfWjiTLdHVYxZAYanaoNX0s+Mqs6O0v/AX9JKjAotexnEVY3N7qobomKLwsdAUWV+JOX7yo4jsTNfTqUoLi0phUIVcIIutXuLqJpryjIZVZ3M1v++EEqpEqNo76tzfiQIp9sIH0NG1X5XwJlXPr2/ozQQSnm+nHrz5VgWVpO//Wx2vaZKqq+6pApUXWlZ6Ojpsdm6rUVVT0EzV5fF8cHauq8Mq8hefQGvzvUPf/rZ70NWA89UhWOhap+TD2CXKoC4SS9+75+dLUz2VtmjKrZBVahUmsgQuUvpWyvCKj8sMfgBRIvwTFUdW/l4aKpceCvgbOS2VSagMp3rx3nO9ycPP5vdCKp46zvjhE4HoSo5QFKYcoRVkZkOlLCeqXI13QeiKtTsgqRQuMql/co8YGyHqtBC33TvMdn6s1f1d7/NJcaTIfS+DspK0ZXEi97oojLTbwhV82GokoaBpcrFPLev6qS0T/7oz19p+8UyuWeHKpMyKPx75OkHO2UO3Ovr68tL8Du5cQ+CRVdFIfUyE5PDj1aVqnZB9EuVRo0Bns1VyarqD2SeRRJc2aHKvLeYe1SaH4nTi+uL7WvUUj91F4eC2HYkZlUR9MFuN0RWTUdBlbhwpcraLCZg9ccSl+AdnS1GRFXYXdzDl9dnC2QOBDPt7VtiZN5VBdNT7veXwupb/xWdcX9DqNrnT2XPVCkYBzO2MBvEIakqJiJtTUWXhsLEgX+j6d+zt/XKxHhmN6mdmJMvgn9hOiCrSlXWDjlgDUSVbz/XiKjKbtJYUxjjkInYhbSZHLrsTS7yW41ngmzoHZY4EFVh4KJNV5Yqs5x1IVWhX6r2s5cICzGFFTDl1K2TEJnlMbLfX+CIVv4aOim8w1CV/vEHd7L23r1tuj1+eKdqv9K7+zuda9n2SPAIY6bq/JBy+S2NtEYhVdFux0UaOqUqzy8uxVS0wC0kxdSta4Lmekc/U5g5LO2ousRWMuGS7xZkhCbCb0L6/eKBqqQnXFJlZuchLzE77+qiSj33EYR1+C348Es3uAZVtbKz+z+pKJXZOdXiYHQZdW/dwtm/Hzmk6t0pXGPr7cRroeKoH6KTOg55bKUXaFu2fYgrfd+hmJypD6qI0AJAansJk8IWA4bJsDWlhko3eIjvikZPt5cKJ6aqWODpSZeZ4sLVwpyqu7FAY5P1g3S04s46LFtxm/dMDrQ79v9Jor0iqtLz7gHJRDIjRk1V3H4s5lPlAqr2K0om+JHTGBGr0rABusHirkiOu13QDjrTJ5POznxzqr6zkD+3rB8SkU4Jnx81XAZuQ4nH8uKp4Lb91JixUrXBMZtwVDmBqveWoX8fYG8Ql8JEk56mTU3djZ6kNKVKloCQl7GdnGm4haf4Zzt88NyaxUXZUpeiclR9pWOsVMWqDldSlQQ+qKrThR/5oyra7WgpEVsZnfotbi+w/hEzivJ6uVU0URUMk1dAxxN/aMWbQbSqNdqjav/4eJZKT7T3S9VTL1RxH1FVEsLmNti8zlD0/Yeti5SevDiq0ImAymqVzUM+fPZcNS9sUyUMyOM6v3q31AJVMgeXbMpRn/jL89ZpNxOtirFwnTSnanesVNnaBls6E5/mN0sE+RzIuhXgAd+4B6OJo4xP/VLVf0uiF8NYYKjkU1UOPPpN9in/0g/Fr5aefnOvWzeVKWrXragasrY1VaE4LP/Ko4o5eW9MVLFqOL6mXVsENf+e4mahuGKzVaqqMXh0FzMzWad4LLC6RDtIbVOVPjWswB1py6py4ImjqUjYKF8Vc6qPD+OcItYp40v9s/or37PugisLVLHtKU5wnZ80gZ5yq35BpchJb40q1nIidxFv2PEacYvQZFaXJI5mlarG635hQ10QpHjYs6swVLXtpKpCknH2V+UfR23Et2aOG/w9pggURIEdcGWPqioavIs7qGX3TedURlJTyRthY6r4llP4j2M9QdX52rKq00Tq1385s0tVky5ho5agKCVmMxAnV6De5F+Jwu1yqqgqJHe5tmbS9+xUIO6XBE4lVNnnKhbGNLmubUQUVFchqWc8r2qwPlVSt160h86i6X1tWvjaaQEo9TcQy+Nl6sTop8Q0q1r69ps9t88GWlYVA3AmqkRxNxCdL1q/toSqWHA2DOn0G5F0oV2uYmH/cmqdXzuNBsspLQYZSVUI8ZKDpbBEF8rDwYvOtxBpiphzqiJrcmsZXIWBMISYqRqQVnVNfqN3fqWVT2KqksArVX1PiEmzS4LVMBZLaSG6kFRlHWUjiYrmm0sVd88VkaaIhc5llXH/13IrG4jujJOccjVT3LSwN/OciMf/hso7z1n5u5k42OiMqnSck581f9ydahHSmX1Kqqw+B803AU/zUIqF4LDiEVGl2VeqVazQ7GJKGL1bsvLOf5KVUHEnq8YpVljzhzg7MbeY2nKqZvSUvrK5WFzDqSq9UXkoe0eFRSEBHnmmyt+p6XwDbxlMtgrZX686/7phJZZZ9pLKm3MrGuCoGmv+WHJZqOImXKoim0ae6IQlJVVJ45OQ7app2MNu7qE/rpXCtHv41vMEYda3NNcni8GptMqfZ+rgFo+q/Pf5kvPrZdJarYR+txfqfVMtt5Pyn3/YA7E2BDlUpcenszFSxc7f6PKr49cmD5pKJ4qDsxZFr7U116OKyLSSJtfnvPYAH2lpgEk3rx3OWHR5Nuh8WXDMt2jvSU5Iv8fzJeefsMYxayvX/4pKWy//55O92vSjrMGyPFZ/xIhOURZvp47Sz/mRiRaYdc+j6QioUj0BgCrJXrXE0GdL5HtHjq3uK/Zoo3efeHey/aja1byc2hq7DlX4eSNO0Utd6dfR2RNDx6JkN1HYdeyGXqnKFK9NOFWSvWrEFVWqTNyVcnUkV9TPouvRUCXenptY73NrnEo2K0R728Id9rF7pI4mfeeCmCr+3J/7o2p/9aTVtYl/rrI2s5d+W1sTMxdUyTQt2y5Fe5wudFYgt1SVSLUZmuK8E2roQmG4yg9V9KbpUVoL1mdg2UXL6WWtyMzVVP2v3lsnIxLy1tx//OEVnjloQhVMvDZIceZzr6IENXSffM+UCuPPc7AShfLGf64dwCbPnYDzSKCpcaiKtn/ef2syIt+7tYylRGkRpLao2r1CIcWRP/PuWtAOHbckQukCfGpIFTwz4/B1uXK0vvjN3KVxOpvBrYVVAkuWTUN42kU1belFW0zV8hdCeZ76DwRCWl1aJf29e612Kji1sfj9W/caYAepxrLb6u/+r88Tb6iS1FgyKJbQO91DtR9zsX18yvnK3zyU63vp+cnoZwxem2KHTHidzF1Gr8PHIgMoP3a+WfsBvTfDKKDM/RjNo6OGvKVy6ZgHl6mVlxCqDE7g6CPV9ZowkRNWRYwF6Bi6ANHbs+JcBvE/cCjzvS+DN/Q/rgSKwqoJMlCedQRUyJh/MDN1WYzTov7HybW8+6JZXwFl2RE6MAhLyxUHEMWDw+2qmbGOLEEK6L4lI6FK9oFDYVRLMgoLiUF83Vmvb09jO4wuMhvtvlH44nhUJTQhS2H+UnSGo8XAB0iVctCiShspNVXzUVGlFFmoRsm3bKVdBi+v1w2mmjIipowsRcLpZ3vLFZiqWJ+qaoN8+U7sxm1QxoKcKlPHugOq7IFFDXcSHD744EeiC2+gzWazjcFpZJOqaj9vs0wk+IwFOVWmjnU3VOVgzewPCqfr80Jls2taJUpW3Z9/M5ucqvAlYrr0amcS/F6MFaXKsgtVQFX6vTbt/vj0dW555ZpOJq/WImuVqEKd56auhGyFKpOjXZxRtW81G5cEk0ecnkqYleXH9RWZvni0elmLt40qWkB1VEAqGFBXmAPcG0/VXEKVSW1vZ1RtbG8d2kt0zyQQLycuDDa22HqyUn1x3cZEFS2gOlTlR9DXJ7Hlm98Uzhk8VVEdyCIuHOu6VKnFY1yGc2yixemcvUXtdNakilNds3PBrLxMcNVaz8RRtU856jZbfaZDVbh/NAGVjirge/Ab+gaIU6pC5PUJ9MISrRP3w1Yk7c3rt5lsccP9+SC8bjnKnUmd5MYeZeXOEWFJ8WmfwHWDzt7GV5c+7e7bBoahzk3N+mjLQbiqmfw7tmUbk3N66WXkGk98s+ueZ4d9Wo4lfXjpYXvWQRKwNWybZEd6lW25Y9fYpkIpkK6VdangH5wIze9SzVvoPciOeUW+vUfWw1XNik5w1+OoGtWKeZetV/CueLmYqg4NEwVaIuDjsKV9U0ZkDrONhs1rkiQ5wcIXbY4xEZrfisp1nfDuDAYrZvoRA8f6ZJtJ461+0rwOkKp6o4r68pczv4sh6IYcqu6KqYpVB7HoHt9FmYU9XbPmTThv2fxXy/3E5ASy7CxY55ElWRUjPxePiaoN6jQLrhlIUAog5HITz3Z6btsxvmwqo1ulSpS3YDrbJYYFk/K61Ip5zyTutLkJO7eMqlj3rQX3CeG6ZXosbiI1ZxnYrlhXigX7VAnXfGcZHthscZSC6iwn8EZSNbdMlbo4f60ryn3wU/RSbduu0qNKVcs4ugE7NtdUAae4Napql7n6ymRMPo2wwmh+3atdy3HDzMVUyWoZc1KoBy38VmYnSANz7dF4Bo8pU0pEZxoqze8hqIKeBxJrrCUTHjTzrkwRkgVzLnqmKn/eJ00BzaI9Ya3MGrZ37tx59vx0Vp1i2n3HONeUBPQIC50OlUJVrGvTRPYE1S8To8fUc0VPh6aqp0xVIsgJVQfUzGtmFU/m8U+UAToXR+d/Z95m6/DBBzldx/kfdHsuo2ds71pmmhDZExBK3439UhWrtQu3VCVWQrIoMdiZawvbfT3uZL3o+w/bw3uM25oqjV7ppifYp4o4pCpEW2IrSpWgHhBwHVtT5Zmq7l3HRJXaTd3V4xbXN5QqYmTI3jyqiiyOAamaryxV1gTPDaAKVbzVL1WO0gLlVOVZHPXJeh6o2tiGnrIJoioSecvsU7XBHMcUBG7PAFsxqto4J2AS+6UqceMmLJT7uYiqPDS4rB4vNJosxInAJqrPU0cjOKWqE1TaHjQiOV5vBWAS+6XK0RGI+STIN32K1fpimizqK1eMqmvByZjajz0H+fT1jHpbQcvxUgU4cMMvVV5KiA21fq4MVaIE8n0LMX1iK5FttTzr+T5GahPjjfBWlJ5P4EQwSK8YjqrQ4Ht6QWBgAvmJTidZS2RbIaqqrcGUYjh6qoAOjnLqQNbJIpZwMl6quBlOnGPmwd+T6G7LGLTa0IpQVRRD7Y3c6KkCOjgSsCe4eOMDfa+Ia6rE70v0vofoUhWvqYIJqf5WXz9UiTIKRW0Gd3CUt97sGwayLFi9QzWLveq/+vDOe/c4GWyPbFEVr6myTpWDneddpAL+4etWqUph+bjqfdZKB4dmdoiW1ZB316cCcaJxflW7fXtNlVOq8jO8rJZC4yDlgyrT+8Inve43TTXH+v4WP+KlQVXSbN/2StX81lHVrLy6aLEFTi4EUqKRBWOlCo4Vsa6u8rXX00quxNHe3/49Z2Q0qCq1W99UNdZneGuoIqbraWPd094J8Uo9WqrAWDmnKqG6rDyOnFs7kaEKpseX2q2aqupulqiKGcdixyq8DVRpvFdl3acXR6DHGi9VUKycU0XjUhZGILxPM1RhDmKXU5UfFVjdzTZVql5cU9VZ/5Q2fK0CjpgqIFZeqWpiYwqqMGVJ5NsWl+WRugvtuSEMAq+psh9amY6fKhhW/qlK8iPZbdhV1Too3bZIVVTUmxsJ5MW5FY2cUtWPtbA6s02qOm8HyEUV5B4oC2DHK0AVCCv/VIXcgdGmCpSyhKCqMyMI5MW5qo2rjSCpINYydUVVwvfWQLwTyMlWqYDjpgqClX+qKoWss9pujoWqpWJ6xsBOlM6++uV13NSKGm/p6cwyVXghL8pLV062q1WgCoCVV6py34Ei/Dw4VWwVbk64iuOghJtVFU5HBtF0olKfpoNTpWdYNefOOqLK5HBMth0CD2vXfdh60RV/yycPi6pT770qSHqp+uJYqZ07pkoZruI4KMFUpUfm0XQFVfwonm2q9LalSwwr+ihnR1TZLDKjWA0NqUqU48TGq94gqAJWzfZLVcxzUBKoWUUkyWWWqOJH8exRNa/GBrBvoY8eERClPh3dAlVWbyvHypAqtZOBvuKT//3ZDE4VcLORHlXQ2awbruKbVQST+tXz880gVFn3VrCKU/VeIWTfQlKf9NYYkKFcSK0QVXKsvFJVZFVUk2VzWLsKqnqFmlTF10YXSpz6vqlKuBJxb4HDsZyEXRVwwi3YsBJUSbEypCpSFrKLqqpDlbYfWy+sr0kV8IsUVTzNqRILTTIOqnSdFek5ZxISJVIrQ5UMK+c+QNqbXlBFVooqu3UxSIBQAVebqvSc956hEqnVoUqClR+q2i9bdaqATghBDJgECGG12lQl3PcsRP9EUKkrVZwPMzaqxFjZ8awDo5mrTxXUCXGA0G2mo6YKn68kCg4VczCS1L6zP+0dUwUfOj3P+hQ6Q/cVK9HIqYqBMyhG9LZIWI2DKny+Elf/g4S8V4+qGPMmG4KiEjo+QGS34alivXSThTlVTK1Lol6qk8CIKtGSNA6qtBRALlTos8huGFUx2BofAVXMuRqSEBecKqbWJQPtG2gUao7pgFxYcZIVVpgqXDpaHZjbXFPFzjllfShAzqe+F8SqptgJP0e7Kqg4sU2RokSE6jknWWF1qRJl3MUoBm8vVerjAGnLa0WoEslCkSDsH4Ed44R1JqzoZK5Vp0qg/yH14ltMFXxU4vLvG1urRhUOvi2pp4wIfUmcEnNIqhinhzWqNFyAQqjWVLmiKlZsCF1Zqmi40L5jrhsQSRXjC7BGFd4FKIZqTZU1qkJqlXMSr9KkapAz20BE6FIVu6AKrwAmwZoqfaqAW2wqzchdxpJoyew+Xtjkygx3Zpvw3XnCahRUhdgPyvYGrqlSUqVx8qNPqnpONRrvoRrBROndUYWQ09HeFm50kmBNlQFVEf7EdQBVLy40zlYrvffsxRyn2vBNvMWcI6ysUvXryqibXNnYguJI8DSvqTKSKUV5JfnL/RAcjac29R1xMmJGeTAlHfxSCiurVN3fgx9gjvfCgBYOIc2hH6rCG0pVsSGE2Hhsvqqhd1LJOLB6OXNKlbean2Ifr1BEMtkxogLb5hO/9zXAtjVyqvo321B0ZIxTNVYAqx2wsFpNqkTPN0GIyGjbXls4XAnHSpXqzCIkVWPBSlLvLwQLq2iL2xnhSlKFs+U0azh5VzAcUaWuXOaKKoEHd1CsGlPvSGwtiYdoqtKMFnJpN2aqsFCdq2vujQErR1Ql+EGzRJXIgzsAVn2YZK494RDpln0aP1WTMzRUQX4GnSewqrqpqfjrRCsZeGscjioyGFVC88IbVhKYpE8jxGp6I6gKTQUVlfPkXmDlRFV1U0NJ/UmCGzLnO0HkmpsDqlxjBYJJ2u/YlW+1qPrke9agarlSnYGi3TKiptFu8YiyWAzBqYCGVGVd+E5e8PmVuI/qTqgEbBK4psodVqnG0ec8VEIjYQUZ4dAgnYJRi/CrzZGZ9tfLzi065VxbsiuDPSAvoV+qEvDsn1YClrinyhVWeuXvp3DrN7ZGVdfRgY785nMb142JDd8fJ+W9eK0d6etmQDtWFUOvVCFq11YC1gdVbrCSbHHACisBVvaosvOuqG5kHmtiQjPnteSxnaTwbRw7REuktLuhKoRTxb2XI6pcYKUJFV9V4Y/SaKiq31XiLehZOnTViYOF7jcngQZVzW+N0aLPgoJ0uhuq1DvsuzWj/VAFObLCE1R8J0SowcV5v6qyG6qodxUuT4mbnQfEiCpjgytB5tW7ocq025rTkGxTdaBeXnGLmkHJkhOoDqjo1J3gKn+FTimiib3cHN67CrCS25iDUmWyHzVE5tU7oCo1P4AzrkZxapuqOQAMjJpodFAfVwfcRU/G6OyrSoi8U560d8/NfjH2Xbm9pJDcQ1J1YNIhQu96aL63BUhVCDu2TU0VCWIsVYpZzu1aou+c1df/hDogx7SKkU9xaDV0I3Vt47pjPiBVJorw+eFM7IHnNNGSZkKV1hYmHlXR9gJLVaIxrPqhUTOoBPiGWKqETzF1CRWvLxW9DxQX9SHJtDQclqpdS+VMRmFXiRW6uZ4CCDxkIPYElUBY7eKeB10RzA5UnIiTSh2OgThxVoVhqSrlRP54sxWnKhWXtZ3onnEEPOdm7gkqgTTpYRVrPkXsGSpVf6hk7hHU8aBDlbm0WdZ3R+eXjIcqIipr+86z58fCJq3J/afPQZ/5U8n96XZkDFWwz73xg9+AXKV+iv1ja+0I0EdHem8rHrt92bjuC4Zb8CHooEragw/u3Hleveih1h02Ib2yaXEgN7u32Szu5aRy/bqt27qt27qt27qt27qt27qt221r/x9RGUWB9iMDAA==", "n": 205814, "open": 133723, "secs": 10.306000000000001, "asset": 58430716};
const linksFresh11=WALKABLE11.asset===58430716;
/* Based on city/quality.js in https://github.com/tutan123/Manhattan- @88bd649.
Pure timing and recommendation policies, adapted for the renderer and local controls.
MIT License

Copyright (c) 2026 Blendi

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
'use strict'
// The graphics choice is made before any world buffers or shaders are built.
// One small canvas is reused by Three. Device hints never leave the page.
;(()=>{
 
 const presets={
   high:{pixels:2700000,dpr:1.6,shadow:4096,floor:.65,slow:24,fast:18},
   balanced:{pixels:1200000,dpr:1.25,shadow:2048,floor:.65,slow:29,fast:21},
   low:{pixels:640000,dpr:1,shadow:1024,floor:.63,slow:36,fast:27}
 }
 const label=x=>x[0].toUpperCase()+x.slice(1)
 function recommend({gpu='',threads=0,memory=0,size=0,coarse=false}={}){
   const software=/swiftshader|software rasterizer|llvmpipe|basic render|warp\b/i.test(gpu)
   const tiny=memory&&memory<=4||threads&&threads<5||size&&size<8192
   const limited=/intel.*(?:hd |uhd|iris|graphics (?:5|6)\d\d)|vega [368]|radeon\(tm\) (?:graphics|[356]\d0m)|geforce (?:mx|gt )|gtx (?:[67]\d\d|9[25]0|10[35]0)|quadro k|adreno|mali|powervr/i.test(gpu)
   if(tiny||software||limited)return 'low'
   const strong=/(?:geforce )?rtx (?:20[678]|30[6789]|40[56789]|50[56789])\d|radeon.*rx (?:5[67]|6[6789]|7[6789]|9[06789])\d\d|apple m[2345].*(?:pro|max|ultra)|intel.*arc.*(?:a7|b5)/i.test(gpu)
   if(coarse||threads&&threads<8||memory&&memory<6||!strong)return 'balanced'
   return 'high'
 }
 // A window counts the typical presented frame, with no time charged for
 // loading, overlays, tab changes or a single long streaming hitch.
 function adapt(tier){
   const p=presets[tier],samples=new Float32Array(160)
   let prev=0,n=0,elapsed=0,down=0,up=0,hold=0,poor=0,scale=1
   function reset(){prev=elapsed=n=down=up=poor=0}
   function tick(time){
     const ms=time-prev,skip=!prev||ms<=0
     prev=time
     if(skip)return
     if(ms>600){reset();return}
     elapsed+=ms
     if(n<samples.length)samples[n++]=Math.min(180,ms)
     if(elapsed<1200||n<8)return
     const distribution=samples.subarray(0,n)
     distribution.sort()
     const d=distribution[n>>1]
     const bad=d>p.slow,good=d<p.fast&&distribution[Math.floor(n*.8)]<p.slow
     down=bad?down+1:0
     up=good?up+1:0
     n=elapsed=0
     if(hold){hold--;return}
     if(down>=2&&scale>p.floor+.001){
       scale=Math.max(p.floor,+(scale-.12).toFixed(3))
       down=0;hold=1
       return scale
     }
     if(up>=7&&scale<1){
       scale=Math.min(1,+(scale+.06).toFixed(3))
       up=poor=0;hold=2
       return scale
     }
     poor=bad&&scale<=p.floor+.001?poor+1:0
   }
   return {tick,reset,get scale(){return scale},get constrained(){return poor>=6}}
 }
 window.XMQuality11={presets,adapt,recommend}
})()

/* Based on city/hoopPhysics.js in https://github.com/tutan123/Manhattan- @88bd649.
Local API name adapted. Court coordinates are converted in basketball.js.
MIT License

Copyright (c) 2026 Blendi

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial
portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
'use strict'
// Local court coordinates in metres. Only the initial throw is solved.
// There is no steering or attraction to the hoop once the ball is live.
;(()=>{
const {abs,min,max,sqrt,sin,cos,exp,round}=Math
const H=1/300,G=9.81,R=.12,ring=.235,tube=.012
const drag=.0185,lift=.0028,airSpin=exp(-.12*H)
const clamp=(x,a,b)=>max(a,min(b,x))
function smooth(a,b,t){
 const s=clamp((t-a)/(b-a),0,1)
 return s*s*(3-2*s)
}
function spin(v){return min(19,9.2+v*1.18)*min(1,v/1.5)}
window.XMHoopPhysics=function({floor=()=>0,onEvent=()=>{},court,wet=0}={}){
 // Local adaptation: geometry comes from the same fitted layout as the Blender
 // export. Both rims have a 2 metre setback and an uncovered runoff zone.
 const Z=-court.rim,A=court.halfWidth+.97,B=court.halfLength+1.5
 const Y=floor(0,Z)+3.05
 const b={x:0,y:floor(0,-3.05)+2,z:-3.05,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,
   age:0,made:false,bounces:0,asleep:true,net:0,out:false}
 let active=false,rolling=false,loaded=false,pocket=false,bank=0
 const events={rim:-1,floor:-1,board:-1,post:-1,fence:-1}

 // Invert the actual free-flight integrator in the vertical shot plane.
 // Fix arrival time from the requested distance and a descending arc.
 // Yaw and power errors are applied *after* solving the centered launch.
 function velocity(p,yawError=0,powerError=0){
   const x=-p.x,z=Z-p.z,d=sqrt(x*x+z*z),h=Y-p.y
   const ticks=round(max(.42,sqrt(2*max(0,h+1.16*d)/G))/H),t=ticks*H
   let u=d/t,v=h/t+G*t*.5
   for(let pass=0;pass<4;pass++){
     let ax=u,ay=v,w=spin(u),X=0,S=0
     for(let i=0;i<ticks;i++){
       const f=drag*sqrt(ax*ax+ay*ay),a=-f*ax-lift*w*ay,c=-G-f*ay+lift*w*ax
       X+=H*(ax+H*.5*a);S+=H*(ay+H*.5*c)
       ax+=H*a;ay+=H*c;w*=airSpin
     }
     u+=(d-X)*1.1/t;v+=(h-S)*1.1/t
   }
   const c=cos(yawError),s=sin(yawError),scale=max(0,1+powerError)
   const speed=d>.00001?max(0,u)*scale/d:0
   return {x:(c*x-s*z)*speed,y:v*scale,z:(s*x+c*z)*speed}
 }
 function launch(p,v){
   b.x=p.x;b.y=p.y;b.z=p.z;b.vx=v.x;b.vy=v.y;b.vz=v.z
   const u=sqrt(v.x*v.x+v.z*v.z),w=u>.0001?spin(u)/u:0
   b.wx=-v.z*w;b.wy=0;b.wz=v.x*w
   b.age=b.bounces=b.net=bank=0
   active=true;rolling=loaded=pocket=b.made=b.asleep=b.out=false
   for(const k in events)events[k]=-1
   return b
 }

 // Ball-inflated bounds reject remote objects. Narrow phase uses the
 // closest point on a box, capsule axis or the actual circular rim.
 const shapes=[]
 function shape(kind,e,mu,type,x,y,z,X,Y,Z,r=0){
   const dx=X-x,dy=Y-y,dz=Z-z,rad=R+r,side=rad+(type===2?ring:0)
   shapes.push({kind,e,mu,type,x,y,z,X,Y,Z,dx,dy,dz,rad,inv:1/(dx*dx+dy*dy+dz*dz||1),
     left:min(x,X)-side,right:max(x,X)+side,low:min(y,Y)-rad,high:max(y,Y)+rad,
     near:min(z,Z)-side,far:max(z,Z)+side})
 }
 function pipe(x,y,z,X,Y,Z,r){shape('post',.48,.44,1,x,y,z,X,Y,Z,r)}
 for(const end of [-1,1]){
   const z=end*court.rim,h=floor(0,z)+3.05,foot=floor(0,end*court.foot)
   shape('rim',.69,.28,2,0,h,z,0,h,z,tube)
   shape('board',.75,.29,0,-.90,h-.15,end*(court.rim+.38),.90,h+.90,end*(court.rim+.455))
   shape('rim',.54,.38,0,-.101,h-.082,end*(court.rim+.218),.101,h+.005,end*(court.rim+.38))
   pipe(0,foot,end*court.foot,0,foot+1.78,end*court.foot,.116)
   pipe(0,foot+1.78,end*court.foot,0,h+.35,end*court.foot,.089)
   pipe(0,h+.342,end*court.foot,0,h+.342,end*(court.rim+.455),.074)
   pipe(0,h-.59,end*court.foot,0,h+.285,end*(court.rim+.565),.052)
 }
 // The two filmed end stands face an open forecourt; no invisible side panels.
 const ground={kind:'floor',e:.779-.055*wet,mu:.49-.193*wet}
 let hit,until,nx,ny,nz,penetration
 function pick(q,t,u,v,w,d){
   if(t>=until||u*b.vx+v*b.vy+w*b.vz>=-1e-8)return
   until=t;hit=q;nx=u;ny=v;nz=w;penetration=max(0,-d)
 }
 function sweep(q,speed){
   let t=0
   for(let i=0;i<32&&t<until;i++){
     const x=b.x+t*b.vx,y=b.y+t*b.vy,z=b.z+t*b.vz
     let u,v,w,inside=false
     if(q.type===2){
       const h=z-q.z,a=sqrt(x*x+h*h)
       inside=a<ring
       const m=a>.000001?1-ring/a:0
       u=a>.000001?x*m:ring;v=y-q.y;w=h*m
     }else if(q.type===1){
       const h=clamp(((x-q.x)*q.dx+(y-q.y)*q.dy+(z-q.z)*q.dz)*q.inv,0,1)
       u=x-q.x-h*q.dx;v=y-q.y-h*q.dy;w=z-q.z-h*q.dz
     }else{
       const X=clamp(x,min(q.x,q.X),max(q.x,q.X)),Z=clamp(z,min(q.z,q.Z),max(q.z,q.Z))
       u=x-X;w=z-Z
       if(q.type===3){
         const h=floor(X,Z)
         v=y-clamp(y,h+q.lintel,h+6.096)
       }else v=y-clamp(y,q.y,q.Y)
     }
     const len=sqrt(u*u+v*v+w*w),d=len-q.rad
     if(len<1e-10)return
     u/=len;v/=len;w/=len
     if(d<1e-6){
       if(inside&&u*b.vx+v*b.vy+w*b.vz>=0&&speed>1e-6){
         // A fast diameter crossing can leave one lip and touch the
         // opposite lip in this very substep. Continue across the gap.
         t+=.00002/speed
         continue
       }
       pick(q,t,u,v,w,d);return
     }
     // Convex bodies admit a separating tangent plane. The inner
     // rim is concave so advance there by safe signed distance instead.
     const rate=inside?speed:-(u*b.vx+v*b.vy+w*b.vz)
     if(rate<1e-8)return
     t+=d/rate
   }
 }
 function slope(x,z){
   const a=(floor(x-.035,z)-floor(x+.035,z))/.07,c=(floor(x,z-.035)-floor(x,z+.035))/.07
   ny=1/sqrt(1+a*a+c*c);nx=a*ny;nz=c*ny
 }
 function first(dt){
   hit=null;until=dt+1e-10
   const X=b.x+b.vx*dt,S=b.y+b.vy*dt,Z=b.z+b.vz*dt
   const left=min(b.x,X),right=max(b.x,X),low=min(b.y,S),high=max(b.y,S),near=min(b.z,Z),far=max(b.z,Z)
   if(!rolling&&low<Y-2.64){
     slope(b.x,b.z)
     const d=(b.y-floor(b.x,b.z))*ny-R,rate=-(nx*b.vx+ny*b.vy+nz*b.vz)
     if(rate>1e-8)pick(ground,max(0,d/rate),nx,ny,nz,d)
   }
   if(left> -5.17&&right<5.17&&near> -6.83&&far<6.83)return
   const speed=sqrt(b.vx*b.vx+b.vy*b.vy+b.vz*b.vz)
   for(let i=0;i<shapes.length;i++){
     const q=shapes[i]
     if(q.right<left||q.left>right||q.high<low||q.low>high||q.far<near||q.near>far)continue
     sweep(q,speed)
   }
 }

 // Normal bounce plus a friction impulse at the actual contact point.
 // A hollow sphere has I/(m R²)=2/3. Slip at the patch includes spin.
 function bounce(){
   const speed=-(nx*b.vx+ny*b.vy+nz*b.vz)
   const e=hit.e*smooth(.44,1.37,speed),j=speed*(1+e)
   const u=b.vx+speed*nx-R*(b.wy*nz-b.wz*ny)
   const v=b.vy+speed*ny-R*(b.wz*nx-b.wx*nz)
   const w=b.vz+speed*nz-R*(b.wx*ny-b.wy*nx)
   const slip=sqrt(u*u+v*v+w*w),k=min(.4,hit.mu*j/max(.00001,slip))
   b.vx+=j*nx-k*u;b.vy+=j*ny-k*v;b.vz+=j*nz-k*w
   const rot=k*1.5/R
   b.wx+=rot*(ny*w-nz*v);b.wy+=rot*(nz*u-nx*w);b.wz+=rot*(nx*v-ny*u)
   const push=.000003+penetration
   b.x+=nx*push;b.y+=ny*push;b.z+=nz*push
   if(hit===ground){
     if(speed>.33)b.bounces++
     if(e*speed<.26)rolling=true
   }else if(rolling&&b.vy>.14)rolling=false
   const kind=hit.kind
   if(speed>.33&&b.age-events[kind]>.044){
     events[kind]=b.age
     onEvent(kind,speed,b.x,b.y,b.z)
   }
 }
 function advance(t){
   if(!b.made&&b.vy<0&&b.y>=Y&&b.y+t*b.vy<=Y){
     // Resolve the actual plane crossing before any later contact.
     // The *whole ball* must fit through the metal throat at this instant.
     const at=(Y-b.y)/b.vy,x=b.x+at*b.vx,z=b.z+at*b.vz
     const clear=ring-tube-R+.000002
     if(x*x+(z-Z)*(z-Z)<=clear*clear){
       pocket=b.made=true
       onEvent('made',-b.vy,x,Y,z)
     }
   }
   b.x+=b.vx*t;b.y+=b.vy*t;b.z+=b.vz*t
   if(!b.out&&(abs(b.x)>A+R||abs(b.z)>B+R)){
     b.out=true
     onEvent('out',sqrt(b.vx*b.vx+b.vy*b.vy+b.vz*b.vz),b.x,b.y,b.z)
   }
 }
 function travel(){
   let t=H
   for(let i=0;i<6&&t>1e-9;i++){
     first(t)
     if(!hit){advance(t);return}
     advance(min(t,until));t-=until
     bounce()
   }
 }
 function roll(){
   slope(b.x,b.z)
   // Ground reaction removes the normal component. The shell's inertia
   // absorbs 40% of the force down the slope. Rolling resistance and a
   // small deadband keep a stopped ball from vibrating indefinitely.
   const s=nx*b.vx+ny*b.vy+nz*b.vz-G*ny*H*.6
   b.vx-=s*nx;b.vy-=s*ny+G*H*.6;b.vz-=s*nz
   const speed=sqrt(b.vx*b.vx+b.vy*b.vy+b.vz*b.vz)
   const fade=max(0,1-H*(.532+.056*speed)/max(.0001,speed))
   b.vx*=fade;b.vy*=fade;b.vz*=fade
   const yaw=(b.wx*nx+b.wy*ny+b.wz*nz)*(1-4*H)
   b.wx=(ny*b.vz-nz*b.vy)/R+nx*yaw
   b.wy=(nz*b.vx-nx*b.vz)/R+ny*yaw
   b.wz=(nx*b.vy-ny*b.vx)/R+nz*yaw
   if(speed<.017&&abs(yaw)<.12){
     b.vx=b.vy=b.vz=b.wx=b.wy=b.wz=0
     b.asleep=true
   }else travel()
   if(rolling){
     slope(b.x,b.z)
     b.y=floor(b.x,b.z)+R/ny
   }
 }
 function tick(){
   b.age+=H
   if(rolling){roll();return}
   const u=b.vx,v=b.vy,w=b.vz,f=drag*sqrt(u*u+v*v+w*w)
   let ax=-f*u+lift*(b.wy*w-b.wz*v),ay=-G-f*v+lift*(b.wz*u-b.wx*w)
   let az=-f*w+lift*(b.wx*v-b.wy*u)
   // The net can act only after a valid make. A tapered, dissipative
   // pocket checks the horizontal throw and releases below the cord ends.
   if(pocket){
     const depth=Y-b.y,dz=b.z-Z
     b.net=smooth(0,.164,depth)*smooth(.554,.34,depth)
     if(depth>.554||depth<-.04)pocket=false
     if(b.net){
       if(!loaded&&depth>.063){loaded=true;onEvent('net',abs(v),b.x,b.y,b.z)}
       ax-=b.net*(32*u+132*b.x)
       ay-=b.net*5.2*v
       az-=b.net*(32*w+132*dz)
     }
   }
   const k=.5*H
   b.vx+=ax*k;b.vy+=ay*k;b.vz+=az*k
   travel()
   if(!rolling){b.vx+=ax*k;b.vy+=ay*k;b.vz+=az*k}
   const loss=airSpin*(1-.97*H*b.net)
   b.wx*=loss;b.wy*=loss;b.wz*=loss
 }
 function step(dt){
   if(!active||!Number.isFinite(dt)||dt<=0)return b
   bank+=dt
   while(bank>=H-1e-12&&!b.asleep){bank-=H;tick()}
   if(b.asleep){b.age+=bank;bank=0}
   return b
 }
 return {ball:b,launch,velocity,step}
}
})()

'use strict';
const $=id=>document.getElementById(id), canvas=$('gl'), loadBox=$('loading'), PI=Math.PI, rad=PI/180;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const B=FIELD.info, ids=new Map(B.map((r,i)=>[r[0],i])), defaultID='HL-D7EA8A0BE';
const filters=[r=>true,r=>r[12].some(x=>x.startsWith("主路")),r=>r[14],r=>r[13]>5,r=>r[12].includes("狭长待核"),r=>r[19]>0,r=>DETAIL[0][r[0]]>0,r=>!DETAIL[0][r[0]],r=>REGISTER[r[0]].some(Boolean),r=>REGISTER[r[0]][2]>0,r=>REGISTER[r[0]][3]>0,r=>!REGISTER[r[0]].some(Boolean)];
let list=B,selected=ids.get(location.hash.slice(1).toUpperCase())??ids.get(defaultID);
let cx=-335,cy=-526,cz=0,span=490,heading=.48,elev=36*rad,pan=false;
const gl=canvas.getContext('webgl2',{alpha:false,antialias:true,depth:true,preserveDrawingBuffer:true});
const parked11=[],drive11={active:false,visible:false,angle:0,v:0,body:0,color:3,dist:0,turn:0,brake:false};
let ultra11=false;
let trainClock11=0,trainPass11=null;
let wait=0,ready=false,draw,pick,dz,sat,shaded=false,satLoading=false,dirty=true;
function msg(t){$('msg').textContent=t}
function redraw(change=false){
 dirty=dirty||change;
 if(ready&&!wait)wait=requestAnimationFrame(()=>{wait=0;draw()});
}
function failure(e){
 console.error(e);loadBox.hidden=false;loadBox.innerHTML='浏览器未能显示三维模型。请使用支持 WebGL 2 的新版浏览器，或<a href="index.html#check">查看平面图</a>。';
}
async function unpack(data,type){
 let b;
 if(typeof Uint8Array.fromBase64==='function')b=Uint8Array.fromBase64(data);
 else{const s=atob(data);b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i)}
 const size=new DataView(b.buffer,b.byteOffset+b.length-4,4).getUint32(0,true);
 const reader=new ReadableStream({start(c){c.enqueue(b);c.close()}}).pipeThrough(new DecompressionStream('gzip')).getReader();
 const result=new Uint8Array(size);let off=0;
 while(true){const {value,done}=await reader.read();if(done)break;result.set(value,off);off+=value.length}
 if(off!==size)throw Error('解压长度与场景文件不一致');
 return new type(result.buffer);
}
function ground(x,y){
 const u=clamp((x+10200)/25,0,935.99999),v=clamp((y+3350)/25,0,709.99999);
 const i=u|0,j=v|0,a=3*(i+j*937),h=dz[a],b=dz[a+3],c=dz[a+2811],d=dz[a+2814];
 return h+(b-h)*(u-i)+(c-h)*(v-j)+(d+h-b-c)*Math.min(u-i,v-j);
}

// Town-local +X north, +Y west. Approximate solar time at the mine gate in UTC+8.
// The annual Fourier approximation is for the landscape light, with no terrain horizon mask.
let season11=2,solarCache11=null;
const solarDays11=[80,172,266,355],seasonName11=['春分','夏至','秋分','冬至'];
function itsSun11(m=minutes7,which=season11){
 let k=solarCache11;if(k&&k.m===m&&k.which===which)return k;
 const rad=Math.PI/180,P=27.9665*rad;
 const t=2*Math.PI*(solarDays11[which]-1)/365,s=Math.sin,c=Math.cos;
 const dec=.006918-.399912*c(t)+.070257*s(t)-.006758*c(2*t)+.000907*s(2*t)-.002697*c(3*t)+.00148*s(3*t);
 const correction=229.18*(.000075+.001868*c(t)-.032077*s(t)-.014615*c(2*t)-.040849*s(2*t));
 const noon=720-4*(112.8546-120)-correction;
 const span=Math.acos((s(-.833*rad)-s(P)*s(dec))/(c(P)*c(dec)))*4/rad;
 const h=(m-noon)*rad*.25,N=c(P)*s(dec)-s(P)*c(dec)*c(h),W=c(dec)*s(h),Z=s(P)*s(dec)+c(P)*c(dec)*c(h);
 // Keep the night shadow frame well conditioned while the direct term fades to zero.
 const up=Math.max(.024,Z),L=Math.hypot(N,W,up);
 const v=clamp((Z+.124)*4.86,0,1),day=v*v*(3-2*v),warm=day*clamp((.417-Z)*2.84,0,1);
 return solarCache11={m,which,day,warm,Z,light:[N/L,W/L,up/L],sunrise:noon-span,sunset:noon+span,noon}
}
function localMinute11(t){
 const k=Math.round(t);return [Math.floor(k/60),k%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function solarChoice11(id){
 season11=id;solarCache11=null;
 for(let node of document.querySelectorAll('[data-season]')){
  let yes=+node.dataset.season===id;
  node.classList.toggle('on11',yes);
  node.setAttribute('aria-pressed',String(yes))
 }
 displayWeather11();redraw(true)
}

// Full-frame lens settings. The source matching camera owns its own exposure.
const optics11={focus:9,fstop:4,ev:0,depth:false,auto:true,locked:false,capturing:false,busy:false};
const budget11={cap:0,next:0,on:false,controller:null,res:1,advised:'',last:0};
function refreshBudget11(){
 const b=budget11;
 b.controller=b.on?XMQuality11.adapt(['low','balanced','high'][quality7]):null;
 b.res=1;b.last=0;
}
function adaptFrames11(t){
 const b=budget11,c=b.controller;
 if(!c||!b.on)return;
 if(!walking||deck11.intro||!ready||document.hidden||document.querySelector('dialog[open]')||
    optics11.locked||optics11.busy||match11.capturing||!$('cameraPanel11').hidden||
    !live7||!linksReadyForFrame11()){
  c.reset();return
 }
 const next=c.tick(t);
 if(next&&next!==b.res){b.res=next;b.last=t;resize();displaySettings11()}
}
function linksReadyForFrame11(){
 return window.isResident11?.()??false
}
function lensUniforms11(lens){
 const o=optics11;
 return match11.capturing||!walking?[0,0,0,0]:[o.auto?-1:o.focus,o.depth?o.fstop:0,o.ev,18*lens]
}
function updateOptics11(){
 const o=optics11;
 $('focusOut11').textContent=o.auto?'中央':(o.focus<10?o.focus.toFixed(1):Math.round(o.focus))+' m';
 $('fOut11').textContent='ƒ/'+o.fstop.toFixed(1);
 $('evOut11').textContent=(o.ev>0?'+':'')+o.ev.toFixed(1);
 $('focus11').disabled=o.auto||!o.depth;
 $('focusMode11').checked=o.auto;
 $('depth11').checked=o.depth;
 $('fstop11').disabled=!o.depth;
 $('focusMode11').disabled=!o.depth;
 $('depthGroup11').hidden=!active7;
 $('focused11').hidden=!active7||!o.depth||!o.auto||deck11.panel!=='cameraPanel11';
 $('lampFreeze11').checked=o.locked;$('thaw11').hidden=!o.locked;
}
function useAutoLevel11(value,manual=true){
 budget11.on=!!value;$('elastic11').checked=budget11.on;
 if(manual)try{localStorage.setItem('xm.v8.adaptive',budget11.on?'1':'0')}catch{}
 refreshBudget11();resize();displaySettings11()
}
function playTime11(){
 return !optics11.busy&&!optics11.locked
}
function clearLens11(){
 Object.assign(optics11,{focus:9,fstop:4,ev:0,depth:false,auto:true,locked:false});
 $('focus11').value=Math.round(100*Math.log(9/.55)/Math.log(250/.55));
 $('fstop11').value=40;$('ev11').value=0;
 updateOptics11();redraw(true)
}
function startLens11(){
 const o=optics11;
 const limit=$('cap11');
 try{const n=Number(localStorage.getItem('xm.v8.frameCap'));if([0,20,30,60,90,120].includes(n))budget11.cap=n}catch{}
 limit.value=String(budget11.cap);
 limit.onchange=()=>{
  budget11.cap=+limit.value;budget11.next=0;
  try{localStorage.setItem('xm.v8.frameCap',limit.value)}catch{}
 };
 $('elastic11').onchange=e=>useAutoLevel11(e.target.checked);
 $('depth11').onchange=e=>{o.depth=e.target.checked;updateOptics11();redraw(true)};
 $('lampFreeze11').onchange=e=>{o.locked=e.target.checked;if(o.locked){idleRide11();bootUp11(true)}updateOptics11();kickHUD11();redraw(true)};
 $('focusMode11').onchange=e=>{o.auto=e.target.checked;updateOptics11();redraw(true)};
 $('focus11').oninput=e=>{o.focus=.55*Math.pow(250/.55,+e.target.value/100);updateOptics11();redraw(true)};
 $('fstop11').oninput=e=>{o.fstop=+e.target.value*.1;updateOptics11();redraw(true)};
 $('ev11').oninput=e=>{o.ev=+e.target.value*.1;updateOptics11();redraw(true)};
 $('resetOptics11').onclick=clearLens11;
 $('capture4k11').onclick=()=>captureLarge11();
 $('thaw11').onclick=()=>{o.locked=false;updateOptics11();kickHUD11();redraw(true)};
 let pref='';
 try{pref=localStorage.getItem('xm.v8.adaptive')||''}catch{}
 const glid=gl.getExtension('WEBGL_debug_renderer_info');
 const info={gpu:glid?gl.getParameter(glid.UNMASKED_RENDERER_WEBGL):'',threads:navigator.hardwareConcurrency||0,memory:navigator.deviceMemory||0,size:gl.getParameter(gl.MAX_TEXTURE_SIZE),coarse:matchMedia('(pointer:coarse)').matches};
 budget11.advised=XMQuality11.recommend(info);
 // Automatically tune only when no explicit quality has been selected.
 const auto=(prefs11.get('adapt')??(pref||(!prefs11.has('level')?'1':'0')))==='1';
 if(auto&&!prefs11.has('level'))quality11(['low','balanced','high'].indexOf(budget11.advised));
 useAutoLevel11(auto,false);clearLens11()
}
async function captureLarge11(){
 const o=optics11;
 if(o.busy||!ready||match11.capturing)return;
 if(!active7&&Math.min(gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),...gl.getParameter(gl.MAX_VIEWPORT_DIMS))<3840)return toast11('本机分辨率受限，可保存当前画面');
 const old=[quality7,ultra11,live7],useGpu=active7;
 const button=$('capture4k11');o.busy=true;button.disabled=true;button.textContent='正在取景…';
 try{
  const settle=async()=>{await new Promise(r=>requestAnimationFrame(r));if(active7)await wg7.queue.onSubmittedWorkDone()};
  const start=performance.now();live7=false;
  // Wait for geometry and LOD bins while retaining the exact pose and simulation time.
  do{draw();await settle()}while(!linksReadyForFrame11()&&performance.now()-start<8000);
  if(!linksReadyForFrame11())throw Error('资源仍在准备，请稍候再试');
  quality7=2;ultra11=true;o.capturing=true;
  canvas.width=3840;canvas.height=2160;dirty=true;
  // Submit taps without advancing the clock. Read back within the final frame
  // before WebGPU presents and invalidates the swap chain.
  for(let j=0;j<(useGpu?8:1);j++){
   draw();
   if(useGpu&&!active7)throw Error('本机暂时无法使用 WebGPU 进行 4K 取景');
   if(useGpu)await wg7.queue.onSubmittedWorkDone()
  }
  const source=active7?$('wg7'):canvas;
  const blob=await new Promise(r=>{draw();source.toBlob(r,'image/png')});
  if(!blob||source.width!==3840||source.height!==2160)throw Error('显存或画布空间不足，请保存当前画面');
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='湘锰_取景_'+Date.now()+'_3840x2160.png';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),8000);toast11('已导出 3840 × 2160 静帧')
 }catch(e){toast11(e.message)}
 finally{
  [quality7,ultra11,live7]=old;
  o.capturing=o.busy=false;button.disabled=false;button.textContent='4K 静帧';
  resize();redraw(true);displaySettings11()
 }
}

const vert=`#version 300 es
precision highp float;
layout(location=0)in vec3 vert;
uniform highp sampler2D joints15;
vec4 joint15(int j,int row){return texelFetch(joints15,ivec2(j,row),0);}
layout(location=1)in vec2 ext;
layout(location=2)in vec4 instance;
layout(location=3)in vec3 vehicleNormal;
layout(location=4)in vec4 carOffset;
layout(location=5)in vec4 carGrade;
layout(location=6)in vec4 carWheel;
layout(location=7)in vec4 carControls;
mat2 rot11(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
uniform int part,pass,walking;
uniform vec3 origin;
uniform vec2 scale;
uniform mat3 view,sun;
uniform vec3 weather10;uniform vec4 eye7;uniform float shadowSize,lens6;
out vec3 pos;
out vec2 data;
out vec3 ls;
out vec3 normalT;
out vec3 localPos11;
void main(){
 if(part==13){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,.9999999,1.);return;}
 localPos11=vert;vec3 p=vert;data=ext;normalT=vec3(0.,0.,1.);
 if(part==17&&fract(ext.x)>0.){
  uint b=uint(fract(ext.x)*65536.)-1u;
  vec2 a=vec2(b%128u,b/128u)*(2./127.)-1.;
  float z=1.-abs(a.x)-abs(a.y);
  normalT=normalize(vec3(z<0.?(1.-abs(a.yx))*sign(a):a,z));
  data=vec2(floor(ext.x),2.);
 }
 if(part==0){
    p=vec3(float(gl_VertexID%937)*25.-10200.,float(gl_VertexID/937)*25.-3350.,vert.x);
    data=vert.yz;
 }
 if(part==5){
   if(instance.w<=0.){gl_Position=vec4(2,2,2,1);return;}
   float n=fract(dot(instance.xy,vec2(.121,.719)));
   float a=n*6.28,c=cos(a),s=sin(a);
   mat2 rot=mat2(c,s,-s,c);
   p.xy=rot*p.xy*(.81+.39*n);
   p.z=vert.z*(.88+.23*fract(instance.x*.83));
   p=instance.xyz+p*instance.w;
   p.xy+=vec2(.075,.043)*weather10.y*min(instance.w,12.)*pow(max(vert.z,0.),2.)*(.47*sin(eye7.z*1.53+instance.x*.12)+.26*sin(eye7.z*2.4+instance.y));
   normalT=normalize(vec3(rot*vert.xy,vert.z-.61));
   data=vec2(n,ext.x);
 }
 if(part==15&&carControls.w>=1.5){
   int row=int(carControls.w-2.);
   int tag=int(ext.x);
   int a=(tag&31)*3,b=((tag>>5)&31)*3;
   float w=float((tag>>10)&127)/127.;
   vec4 x=mix(joint15(a,row),joint15(b,row),w);
   vec4 y=mix(joint15(a+1,row),joint15(b+1,row),w);
   vec4 z=mix(joint15(a+2,row),joint15(b+2,row),w);
   mat3 axes=mat3(carGrade.xyz,carWheel.xyz,carControls.xyz);
   vec4 h=vec4(p,1.);
   p=carOffset.xyz+axes*vec3(dot(h,x),dot(h,y),dot(h,z));
   normalT=axes*vec3(dot(vehicleNormal,x.xyz),dot(vehicleNormal,y.xyz),dot(vehicleNormal,z.xyz));
   int code=int(abs(ext.y));
   vec3 dye=joint15(51+((tag>>17)&15),row).rgb;
   localPos11=vec3(ivec3(code,code>>8,code>>16)&ivec3(255))/255.*dye;
   vec2 xy=vec2(.0);
   if(ext.y<0.){
    int grid=code-1;
    xy=vec2(float(grid&4095),float(grid>>12))/4095.;
    localPos11=joint15(63,row).rgb;
   }
   data=vec2(300.+xy.x,4096.+xy.y*256.);
 }else if(part==15&&carControls.w>.5){
   mat3 axes=mat3(carGrade.xyz,carWheel.xyz,carControls.xyz);
   vec3 localN=vehicleNormal;
   if(ext.x>=100.&&abs(ext.y)>255.){
    uint bits=uint(abs(ext.y));
    vec3 dp=vec3(uvec3(bits,bits>>8u,bits>>16u)&uvec3(255u))-128.;
    p+=.001*dp*(ext.y<0.?carWheel.w:carGrade.w);
   }
   if(ext.x>=100.&&ext.y==45.){
    mat2 bend=rot11((1.-carGrade.w)*smoothstep(-.139,.219,p.x)*.258);
    p.xy=vec2(.323,0.)+bend*(p.xy-vec2(.323,0.));localN.xy=bend*localN.xy;
   }
   p=carOffset.xyz+axes*p;normalT=normalize(axes*localN);
   data=vec2(ext.x,4096.+carOffset.w+(ext.x<100.?32.*carGrade.w:0.));
 }else if(part==15){
  vec3 n=vehicleNormal;
  int id=int(round(ext.y));
  if(id==-1&&carGrade.w<.5)p=vec3(0.);
  if(id<=-11)localPos11=vec3(float((-id-11)%2),float((-id-11)/2),carControls.z);
  if(id>0){
   vec3 axis=vec3((id>=3?1.:-1.)*carWheel.y+carControls.y,(id%2==0?1.:-1.)*carWheel.w,carWheel.z);
   mat2 roll=rot11(-carWheel.x),steer=rot11(id>=3?carControls.x:0.);
   p-=axis;p.xz=roll*p.xz;p.xy=steer*p.xy;p+=axis;
   n.xz=roll*n.xz;n.xy=steer*n.xy;
  }
  vec3 up=normalize(vec3(-carGrade.xy,1.)),front=normalize(vec3(1.,0.,carGrade.x));
  mat3 axes=mat3(front,cross(up,front),up);
  p=axes*p;n=axes*n;
  mat2 spin=rot11(carOffset.w);
  p.xy=spin*p.xy;p+=carOffset.xyz;
  normalT=vec3(spin*n.xy,n.z);
  data=vec2(ext.x,carGrade.z+32.*carGrade.w);
 }

 vec3 v=p-origin;
 vec3 vCam=view*v;
 vec3 w=(sun*v)/vec3(shadowSize,shadowSize,5000.);
 gl_Position=pass==1?vec4(w,1.):vec4(vCam.xy*scale,-vCam.z/min(32000.,max(850.,shadowSize*2.)),1.);
 if(walking==1&&pass!=1){
   float d=-vCam.z;
   float f=max(1.12,lens6*scale.y/scale.x);
   gl_Position=vec4(vCam.x*f*scale.x/scale.y,vCam.y*f,d*1.00004-.18,d);
 }
 pos=p;ls=w*.5+.5;
}`;
const frag=`#version 300 es
precision highp float; precision highp int;
precision highp sampler2DShadow;
in vec3 pos;
in vec2 data;
in vec3 ls;
in vec3 normalT;
in vec3 localPos11;uniform sampler2D console11;
uniform int part,pass,sel,mode,check;
uniform float shadowSize;
uniform vec3 sunlight;
uniform sampler2D imageTex,coverTex,atlas,signboard,contact11,habitat11,faces15;
uniform vec2 contactOrigin11;
uniform sampler2DShadow depthTex;
out vec4 color;
uniform int historic,walking,fused,clay;uniform vec3 origin;
uniform float cutoff;
bool inYard(vec2 p){
 if(p.x<210.||p.x>275.||p.y< -438.||p.y> -360.)return false;
 const vec2 poly[10]=vec2[10](vec2(265.793,-360.699),vec2(272.624,-371.97),vec2(274.081,-408.491),vec2(272.988,-429.802),vec2(268.343,-433.628),vec2(251.403,-435.54),vec2(216.977,-437.453),vec2(211.148,-434.584),vec2(210.465,-370.376),vec2(210.352,-361.61));
 bool hit=false;
 for(int k=0;k<10;k++){
  vec2 a=poly[k],b=poly[(k+1)%10];
  if((a.y>p.y)!=(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)hit=!hit;
 }
 return hit;
}
float hash(vec2 p){
 vec3 p3=fract(p.xyx*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
uniform vec4 eye7;float shadow(){
 if(min(ls.x,ls.y)<.001||max(ls.x,ls.y)>.999)return 1.;
 vec3 q=ls;if(eye7.w<.5)q.xy*=.5;q.z-=(.034+min(2.1,shadowSize*.0013))/10000.;
 if(eye7.w<.5)return texture(depthTex,q);float light=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++)light+=texture(depthTex,q+vec3(float(i),float(j),0.)*(.84/2048.));
 return light/9.;
}
uniform highp sampler2DArray skins7;
uniform float cycling10;uniform vec3 weather10;
uniform vec4 sun7; // daylight, sunset, clouds, rain
 // canvas, time, quality
uniform mat3 view;
uniform vec2 scale;
uniform float lens6;
vec3 sky7(vec3 v){
 float h=clamp(v.z,0.,1.);
 vec3 rim=mix(vec3(.071,.108,.17),vec3(.824,.849,.86),sun7.x);
 vec3 zen=mix(vec3(.019,.033,.074),vec3(.254,.482,.695),sun7.x);
 rim=mix(rim,vec3(.967,.586,.331),sun7.y*.72);
 zen=mix(zen,vec3(.425,.486,.534)*(.2+.8*sun7.x),sun7.z);
 vec3 sky=mix(rim,zen,sqrt(h));
 vec2 p=v.xy/(.13+h)*1.41+eye7.z*weather10.y*vec2(.012,.006);
 float n=.52*noise(p)+.26*noise(2.9*p)+.13*noise(8.*p)+.09*noise(p*19.);
 sky=mix(sky,vec3(.948,.942,.927)*(.118+.87*sun7.x-.22*sun7.z),smoothstep(.38-.3*sun7.z,.79,n)*.88);
 return mix(sky,vec3(.78,.818,.827)*(.11+.89*sun7.x),weather10.x*.91)+vec3(1.,.88,.7)*pow(max(dot(v,sunlight),0.),35.)*.35*sun7.x*(1.-sun7.z);
}
uniform highp sampler2D skyline12,streetFrame12;
uniform vec4 prevEye12;
uniform mat3 prevBasis12;
uniform vec2 prevLens12;
// Short world-space march through the same terrain, roof and canopy heights
// as WebGPU. Outside the survey and at low quality keep the sky response.
vec3 urban12(vec3 p,vec3 n,vec3 r,vec3 env,float rough){
 if(eye7.w<.5||r.z>.68||r.z<-.45||rough>.65)return env;
 float t=1.8;
 vec3 start=p+n*(n.z>.7?.14:1.26);
 // The avenue has continuous shop fronts along two parallel building lines.
 // Intersect that corridor before the coarser town field to avoid steps in
 // the reflections when the march skips across a thin facade.
 float crossSt=p.y+486.86-.06*(p.x+336.);
 float sideways=r.y-.06*r.x;
 float dist12=(sign(sideways)*12.8-crossSt)/(abs(sideways)<.001?.001:sideways);
 float streetWeight=0.;
 if(prevEye12.w>0.&&n.z>.78&&abs(crossSt)<12.&&abs(p.x+336.)<80.&&dist12>0.){
  float depth12=clamp(dist12,2.,86.);
  vec3 q=start+r*depth12;
  vec3 view12=prevBasis12*(q-prevEye12.xyz);
  vec2 screen=.5+.5*prevLens12*view12.xy/max(-view12.z,.1);
  screen.y=1.-(1.-screen.y)*prevEye12.w;
  vec2 edge=min(screen,1.-screen);
  streetWeight=smoothstep(.02,.145,min(edge.x,edge.y))*smoothstep(.6,3.,-view12.z)
   *(1.-smoothstep(53.,80.,abs(p.x+336.)))*(1.-smoothstep(7.,12.,abs(crossSt)))
   *smoothstep(.15,1.2,q.z-prevEye12.z)*(1.-smoothstep(11.,22.,q.z-p.z));
  if(streetWeight>.01){
   vec2 blur=vec2(.00091,.0042)*(.55+rough*6.);
   vec3 local=.5*textureLod(streetFrame12,screen,0.).rgb
      +.25*(textureLod(streetFrame12,screen+blur,0.).rgb+textureLod(streetFrame12,screen-blur,0.).rgb);
   env=mix(env,local*(1.+.49*(1.-sun7.x)),streetWeight*.86);
   if(streetWeight>.97)return env;
  }
 }
 for(int i=0;i<10;i++){
  vec3 q=start+r*t;
  vec2 uv=(q.xy+vec2(912.,1592.))/2048.;
  if(max(abs(uv.x-.5),abs(uv.y-.5))>.49)break;
  vec3 h=textureLod(skyline12,uv,0.).rgb*153.-16.;
  float wall=min(h.y-q.z,h.y-h.x-1.),crown=min(h.z-q.z,q.z-h.x-1.4);
  if(max(wall,crown)>.0){
   vec2 cell=vec2(dot(q.xy,vec2(-r.y,r.x))*.31,(q.z-h.x)*.309);
   float seed=hash(floor(cell));
   vec2 local=abs(fract(cell)-.5);
   float pane=1.-smoothstep(.12,.37,max(local.x,local.y));
   vec3 facade=mix(vec3(.42,.39,.36),vec3(.145,.20,.24),pane)*(.84+.23*seed);
   vec3 lit=pane*vec3(.94,.67,.31)*smoothstep(.61,.77,seed);
   vec3 tint=crown>wall+.51?vec3(.19,.26,.136)*(.68+.51*noise(q.xy)):facade;
   vec3 light=mix(tint*.091+(crown>wall+.51?vec3(0.):lit),tint,sun7.x);
   if(prevEye12.w>0.&&n.z>.78&&q.z>prevEye12.z-.4){
    vec3 prev=prevBasis12*(q-prevEye12.xyz);
    vec2 screen=.5+.5*prevLens12*prev.xy/max(-prev.z,.1);
    screen.y=1.-(1.-screen.y)*prevEye12.w;
    vec2 edge=min(screen,1.-screen);
    float vis=smoothstep(.015,.12,min(edge.x,edge.y))*smoothstep(1.,3.,-prev.z);
    if(vis>.01){
     vec2 radius=vec2(.00053,.006)*(.33+rough*4.);
     vec3 tap=textureLod(streetFrame12,screen,0.).rgb*.5;
     tap+=.25*(textureLod(streetFrame12,screen-radius,0.).rgb+textureLod(streetFrame12,screen+radius,0.).rgb);
     light=mix(light,tap*(1.+.37*(1.-sun7.x)),vis*.86);
    }
   }
   float mask=smoothstep(0.,1.98+.035*t,max(wall,crown))*(1.-smoothstep(41.,87.,t));
   return mix(env,light,mask*(1.-streetWeight)*(1.-smoothstep(.24,.68,r.z))*(1.-rough*.73));
  }
  t=t*1.34+1.36;
 }
 return env;
}
vec3 rain7(vec3 c){
 if(sun7.w<.025||walking!=1||part==15&&data.y>=4095.5)return c;
 vec2 p=gl_FragCoord.xy;p.x+=p.y*(.016+weather10.y*.16);
 float st=floor(p.x*.089),s=hash(vec2(st,3.));
 float i=fract((p.y+eye7.z*(435.+240.*s))/188.+s);
 return mix(c,vec3(.788,.843,.89),.23*sun7.w*s*step(.962-.066*sun7.w,i)*step(.902,fract(p.x*.089)));
}
void main(){
 if(part==13){
  float f=max(1.12,lens6*scale.y/scale.x);
  vec2 q=(gl_FragCoord.xy/eye7.xy*2.-1.)/f;
  vec3 ray=normalize(transpose(view)*vec3(q.x*scale.y/scale.x,q.y,-1.));
  color=vec4(rain7(sky7(ray)),1.);return;
 }


 if(part==15&&data.y>=4095.5&&(int(data.x+.5)==101||int(data.x+.5)==102)){
   vec2 dial=vec2((.5+(.021-localPos11.y)/.064)*.6,.5-(dot(localPos11.xz-vec2(.028,1.179),vec2(.9297765,.3681246))-.007)/.060);
   vec2 uv=int(data.x+.5)==102?vec2(.849-.290*localPos11.y/.068,.5-.982*localPos11.x/.1432):dial;
   vec3 led=texture(console11,clamp(uv,.002,.998)).rgb;
   color=vec4(led*(.82+.22*sun7.x)+.021,1.);return;
 }
 if(part==15&&data.y>=4191.&&(int(data.x+.5)==81||int(data.x+.5)==82)){
   bool phone=int(data.x+.5)==81;
   vec3 q=localPos11-(phone?vec3(.32,.167,1.122):vec3(.455,0.,1.143));
   float h=dot(q,vec3(.764842,0.,.644218));
   vec2 uv=phone?vec2(.672-q.y*4.639,.5-h/.148):vec2(.171875-q.y*5.055,.5-h/.052);
   color=vec4(texture(console11,uv).rgb,1.);return;
 }
 if(part==15&&data.y>=4095.5&&int(data.x+.5)==64){
   vec2 uv=clamp(vec2(.5-(localPos11.y+.144)/.305,.5-(localPos11.z-.941)/.19),vec2(.004),vec2(.996));
   color=vec4(texture(console11,uv).rgb,1.);return;
 }
 if((part==7||part==8||part==9)&&pos.x>126.6&&pos.x<136.&&abs(pos.y+1019.05)<20.)discard;
 if((part==1||part==4)&&int(data.x+.5)==${ids.get('HL-FA0FB7DE5')+1}&&sel!=int(data.x+.5))discard;



 if(fused==1&&abs(pos.x+97.)<30.&&pos.y> -583.&&pos.y< -491.&&(part==7||part==8||part==9))discard;
 if(cutoff<18000.&&part!=0&&part!=3&&pos.y>cutoff)discard;
 if(historic>0&&(part==0||part==3||part==5)&&inYard(pos.xy))discard;
 if(part==5&&data.y>=0.&&walking==0&&shadowSize<400.){
   float a=noise(pos.xy*12.+pos.z*7.4)*.68+.32*noise(pos.yz*4.+pos.x*1.7);
   if(a<.344)discard;
 }
 if(pass==1){color=vec4(1);return;}
 int id=part==1||part==4?int(data.x+.5):0;

 if(part==10)id=65001;if(pass==2){color=vec4(float(id%256),float(id/256),0.,255.)/255.;return;}
 vec3 normal=normalize(cross(dFdx(pos),dFdy(pos)));
 if(part==17&&data.y>1.)normal=normalize(dot(normal,normalT)<0.?-normalT:normalT);
 float m=pos.z+63.;
 float closeup=1.-smoothstep(410.,1450.,shadowSize);
 float alt=1.-smoothstep(2200.,7500.,shadowSize);
 vec3 col;
 if(part==0){
   vec2 tc=(vec2(14400.-pos.y,pos.x+10200.)+5.)/vec2(17760.,23410.);
   float n=noise(pos.xy*.061);
   col=texture(coverTex,tc+(n-.5)*.00021).rgb;
   col*=.91+.112*n+.115*(noise(pos.xy*.42)-.5)*alt+.067*noise(pos.xy*.017);
   vec2 bio=(pos.yx+vec2(2920.,2100.)+3.)/4800.;
   float band=1.-smoothstep(.448,.497,max(abs(bio.x-.5),abs(bio.y-.5)));
   vec4 q=texture(habitat11,bio+(n-.5)*.001);
   vec3 field=mix(vec3(.439,.417,.275),vec3(.551,.383,.258),q.g);
   vec3 soil=mix(field,vec3(.164,.238,.113),smoothstep(.168,.743,q.r+.392*(n-.493)));
   col=mix(col,mix(soil,vec3(.581,.553,.507),smoothstep(.177,.702,q.b))*(.855+.277*n)*mix(1.,.49,q.w),band*.874);
   if(mode==1)col=texture(imageTex,vec2(data.x,1.-data.y)).rgb*1.07+vec3(.035,.033,.031);
   if(mode==2||mode==3){
    col=mix(vec3(.75,.802,.667),vec3(.32,.556,.467),smoothstep(42.,176.,m));
    col=mix(col,vec3(.18,.36,.35),smoothstep(166.,245.,m));
    col=mix(col,vec3(.72,.694,.526),smoothstep(245.,390.,m));
   }
   if(mode==2){
    float stepZ=max(fwidth(m),.045);
    float dist=abs(fract(m*.1+.5)-.5)*10.;
    float strength=1.-smoothstep(0.,stepZ*1.2,dist);
    float bold=step(.44,fract((m+25.)/50.))*step(fract((m+25.)/50.),.56);
    col=mix(mix(col,vec3(.98,.955,.848),.51),vec3(.112,.284,.24),(.44+.29*bold)*strength*(1.-smoothstep(3.,9.,stepZ)));
   }
 }else if(part==15){
   vec3 n=normalize(normalT);if(dot(normal,n)<0.)n=-n;normal=n;
   int k=int(data.x+.5),key11=int(data.y+.5)%32;
   // Perspective interpolation can place a 4096 tag a fraction below the exact integer.
   if(data.y<4095.5&&(k==1||k==16)){
    vec3 viewDir=normalize(origin-pos),R=reflect(-viewDir,normal);
    float f=pow(1.-clamp(abs(dot(viewDir,normal)),0.,1.),3.),range15=distance(origin,pos);
    vec3 env=mix(vec3(.085,.109,.124)*(.26+.74*sun7.x),sky7(R),smoothstep(-.145,.22,R.z));
    if(eye7.w>.5&&range15<64.)env=urban12(pos,normal,R,env,.115);
    color=vec4(vec3(.054,.087,.113)+env*(.51+.36*f),((k==1?.415:.597)+.31*f)*(.45+.55*smoothstep(.77,1.28,range15)));return;
   }else if(data.x>299.){
    col=localPos11;
    vec2 uv=vec2(data.x-300.,(data.y-4096.)/256.);
    if(uv.y>.001){
     vec2 xy=fract(uv*4.);
     float side=abs(xy.x-.5)+.067*smoothstep(.738,.928,xy.y);
     float ink=(1.-smoothstep(.195,.34,side))*smoothstep(.063,.26,xy.y)*(1.-smoothstep(.806,.953,xy.y));
     vec3 skin=textureLod(faces15,clamp(uv,.001,.999)*vec2(1.,1254./1942.),clamp(log2(max(.8,distance(origin,pos)*.573)),0.,4.)).rgb;
     col=mix(col,skin,ink);
    }
   }else if(data.y>=4095.5){
    if(k==70){
     vec3 viewDir=normalize(origin-pos);float f=pow(1.-clamp(abs(dot(normal,viewDir)),0.,1.),3.);
     bool coach=data.y>4351.;
     vec2 q=vec2(abs(localPos11.x)>3.8?localPos11.y:localPos11.x,localPos11.z)*vec2(39.,28.);
     vec2 pq=fract(q)-.5;
     float h=hash(floor(q));
     float wet=coach?sun7.w*(1.-smoothstep(.054,.19,length(pq)))*step(.46,h):0.;
     if(localPos11.x>3.8&&localPos11.z<2.05)wet*=.163;
     vec3 tint=vec3(.1,.167,.213)+.49*sky7(reflect(-viewDir,normal));
     float a=(.27+.37*f)*smoothstep(.24,1.13,distance(origin,pos));
     color=vec4(mix(tint,vec3(.52,.63,.72),wet),mix(a,.792,wet));return;
    }
    if(data.y>4191.&&k==9)k=13;
    if(key11>0&&k==0)k=46+key11;
    col=texelFetch(atlas,ivec2(k,143),0).rgb;
    if(k==100&&key11>0)col=mix(col,texelFetch(atlas,ivec2(46+key11%12,143),0).rgb,.78);
   }else if(k==9||k==10){
    int plate=int(localPos11.z+.5);
    vec2 offset=vec2(float(plate%4)*313.,1254.+86.*float(k==10?6+(plate/4)%2:plate/4));
    vec2 uv=(offset+1.+vec2(311.,84.)*localPos11.xy)/vec2(1254.,1942.);
    col=textureLod(faces15,uv,clamp(log2(max(1.,.9*distance(origin,pos))),.0,4.)).rgb;
   }else col=texelFetch(atlas,k==0?ivec2(key11,142):ivec2(k,141),0).rgb;
 }else if(part==12){col=mod(floor(data.x/vec3(65536.,256.,1.)),256.)/255.;}else if(part==1){
   bool roof=normal.z>.32;
   vec4 mat=texelFetch(atlas,ivec2(id%256,(roof?2:64)+id/256),0);
   int k=int(mat.a*255.+.5);
   col=mat.rgb;
   vec2 st=roof?pos.xy:vec2(dot(pos.xy,normalize(vec2(normal.y,-normal.x))),pos.z);
   col*=.88+.17*hash(vec2(float(id),2.))+.124*noise(st*.35);
   if(roof&&k>0&&k!=3&&k!=5&&k!=10){
      float line=fract(st.y*3.3);
      col*=1.+(.064*cos(st.x*34.)-.125*smoothstep(.82,1.,line))*closeup;
   }else if(!roof&&closeup>.3){
      vec2 brick=st*vec2(3.76,10.4);
      brick.x+=.5*floor(brick.y);
      vec2 b=fract(brick);
      if(k==2||k==5||k==6)col+=closeup*(.069*(hash(floor(brick))-.5)+.067*step(.91,max(b.x,b.y)));
   }
   if(!roof&&normal.z>-.32&&shadowSize<2700.&&shadowSize>550.){
     vec4 measurements=texelFetch(atlas,ivec2(id%256,198+id/256),0)*255.;
     float top=(measurements.x+256.*measurements.y)/80.-128.;
     float fz=max(2.25,measurements.z/48.),level=(top-pos.z)/fz;
     vec2 cell=vec2(st.x/(3.1+.8*hash(vec2(float(id),6.))),level);
     vec2 jamb=abs(fract(cell)-vec2(.5,.472));
     float frame=1.-smoothstep(.257,.274,max(jamb.x,jamb.y*.968));
     if(level>0.&&level*fz<measurements.w*.25&&frame>.001){
       vec3 glass=mix(vec3(.17,.235,.26),vec3(.38,.427,.4),hash(floor(cell)+float(id)));
       if(max(jamb.x,jamb.y*.968)>.235||jamb.x<.013||abs(jamb.y-.119)<.009)glass=mix(col,glass,.44);
       col=mix(col,glass,frame*.92);
     }
   }
   int flag=int(data.y+.5);
   if(check!=0&&flag!=0)col=flag>1?vec3(.85,.293,.225):vec3(.72,.434,.826);
   if(id==sel)col=mix(col,vec3(1.,.52,.15),.48);
 }else if(part==3){
   int k=int(data.x+.5);
   col=texelFetch(atlas,ivec2(k,1),0).rgb;
   if(k==64){
     col=mix(vec3(.19,.39,.4),vec3(.42,.61,.56),noise(pos.xy*vec2(.077,.027)));
     col+=.044*noise(pos.xy*vec2(2.,.22))*alt;
   }else if(k==73){
     col*=.93+.10*step(.49,fract(pos.x/8.));
   }else if(k<5||k==15||(k>64&&k<72)){
     col*=.91+.118*noise(pos.xy*.25)+.105*noise(pos.xy*2.7)*closeup;
     if(k==4||k==15)col*=1.-.12*closeup*step(.93,max(fract(pos.x*5.),fract(pos.y*9.)));
   }
 }else if(part==4){
   int k=int(data.y+.5);col=texelFetch(atlas,ivec2(k,0),0).rgb;
   if(k==4||k==6||k==7||k==8||k==13||k==30||k==37)col+=vec3(.049,.064,.07)*noise(pos.xy*.21+pos.z);
 }else if(part==5){
   if(data.y<0.)col=vec3(.32,.26,.17);
   else{
    float n=.45*data.y+.55*data.x;
    col=mix(vec3(.135,.282,.169),vec3(.49,.59,.226),n);
    col*=.84+.24*noise(pos.xy*2.21+pos.z*1.72)+.14*noise(pos.xy*.66+pos.z);
    normal=normalize(mix(normal,normalT,.68));
   }
 }else{
   int k=int(data.x+.5);col=texelFetch(atlas,ivec2(k,121+part),0).rgb;
   col*=.96+.079*noise(pos.xy*.82);
   if(part==11){vec2 delta=pos.xy-vec2(-335.940506,-509.600392);
 float sx=dot(delta,vec2(.9998977,.0143035)),sy=dot(delta,vec2(-.0143035,.9998977));
 vec2 uv7=vec2(-1.);
 if(abs(sy-1.7490)<.004 && sx>18.1 && sx<27.73&&pos.z>8.14&&pos.z<11.19){
 float u=(27.73-sx)/9.629999999999999,vv=(11.19-pos.z)/3.049999999999999;
 uv7=mix(mix(vec2(404.0,162.0),vec2(465.0,192.0),u),mix(vec2(406.0,211.0),vec2(466.0,244.0),u),vv);
 }
 if(abs(sy-1.7290)<.004 && sx>8.98 && sx<18.02&&pos.z>8.14&&pos.z<11.15){
 float u=(18.02-sx)/9.04,vv=(11.15-pos.z)/3.01;
 uv7=mix(mix(vec2(473.0,197.0),vec2(546.0,233.0),u),mix(vec2(474.0,242.0),vec2(550.0,278.0),u),vv);
 }
 if(abs(sy-1.7630)<.004 && sx>-16.07 && sx<-6.54&&pos.z>8.17&&pos.z<11.992){
 float u=(-6.54-sx)/9.530000000000001,vv=(11.992-pos.z)/3.822000000000001;
 uv7=mix(mix(vec2(709.0,316.0),vec2(832.0,374.0),u),mix(vec2(707.0,374.0),vec2(827.0,432.0),u),vv);
 }
 if(abs(sy-1.7790)<.004 && sx>-27.65 && sx<-16.14&&pos.z>8.17&&pos.z<11.992){
 float u=(-16.14-sx)/11.509999999999998,vv=(11.992-pos.z)/3.822000000000001;
 uv7=mix(mix(vec2(842.0,380.0),vec2(1010.0,464.0),u),mix(vec2(833.0,443.0),vec2(997.0,522.0),u),vv);
 }
 if(abs(sy-1.7900)<.004 && sx>-17.33 && sx<-8.74&&pos.z>6.321&&pos.z<8.079){
 float u=(-8.74-sx)/8.589999999999998,vv=(8.079-pos.z)/1.758000000000001;
 uv7=mix(mix(vec2(710.0,395.0),vec2(846.0,462.0),u),mix(vec2(709.0,419.0),vec2(842.0,485.0),u),vv);
 }
 if(abs(sy-1.7800)<.004 && sx>-21.36 && sx<-17.46&&pos.z>6.34&&pos.z<8.12){
 float u=(-17.46-sx)/3.8999999999999986,vv=(8.12-pos.z)/1.7799999999999994;
 uv7=mix(mix(vec2(853.0,465.0),vec2(907.0,495.0),u),mix(vec2(846.0,489.0),vec2(898.0,518.0),u),vv);
 }
 if(abs(sy-1.4100)<.004 && sx>-3.96 && sx<3.96&&pos.z>17.418&&pos.z<19.38){
 float u=(3.96-sx)/7.92,vv=(19.38-pos.z)/1.9619999999999997;
 uv7=mix(mix(vec2(580.0,101.0),vec2(681.0,137.0),u),mix(vec2(581.0,132.0),vec2(677.0,168.0),u),vv);
 }
 if(abs(sy-1.7200)<.004 && sx>-3.69 && sx<3.69&&pos.z>10.54&&pos.z<13.944){
 float u=(3.69-sx)/7.38,vv=(13.944-pos.z)/3.4040000000000017;
 uv7=mix(mix(vec2(601.0,225.0),vec2(650.0,246.0),u),mix(vec2(602.0,273.0),vec2(651.0,295.0),u),vv);
 }
 if(uv7.x>0.)col=textureLod(signboard,uv7/vec2(1280.,720.),0.).rgb;
   vec2 uv=abs(normal.z)>.65?pos.xy:(abs(normal.x)>.68?pos.yz:pos.xz);
   col*=.83+.14*noise(uv*.85)+.12*noise(uv*vec2(9.,1.3))+.08*noise(uv*35.);
 }else if(part==10){
     vec2 uv=abs(normal.z)>.65?pos.xy:(abs(normal.x)>.68?pos.yz:pos.xz);
     float grit=mix(noise(uv*30.),.5,smoothstep(.018,.086,length(fwidth(uv))));
     float stain=noise(uv*vec2(6.,.55));
     col*=.77+.18*noise(uv*1.3)+.17*grit+.112*stain;
     if(abs(normal.z)<.3){
       float foot=1.-smoothstep(7.37,7.92,pos.z);
       col*=1.-.48*foot*stain;
       if(k==70||k==139||k==207){
         vec2 b=uv*vec2(3.91,12.2);b.x+=.5*floor(b.y);
         col+=(.048*(hash(floor(b))-.5)+vec3(.11)*step(.92,max(fract(b.x),fract(b.y))))*(1.-smoothstep(.28,1.,length(fwidth(b))));
       }
     }
     if(k>=5&&k<=10&&k!=9)col+=vec3(.07,.09,.126)*(.45+.55*noise(uv*1.4));
   }
 }
 float d7=distance(origin,pos);
 vec3 V=walking==1?normalize(origin-pos):normalize(transpose(view)*vec3(0.,0.,1.));
 if(part==18){
  vec3 N=dot(normal,V)<0.?-normal:normal;
  vec3 ray=reflect(-V,N);
  vec2 q=vec2(pos.x+pos.y,pos.z);
  float dirt=smoothstep(.37,.84,noise(q*vec2(11.,.64))*.62+.38*noise(q*137.));
  float f=pow(1.-clamp(dot(N,V),0.,1.),5.);
  vec3 env=mix(vec3(.139,.156,.169)*(.31+.69*sun7.x),sky7(ray),smoothstep(-.18,.21,ray.z));
  if(eye7.w>.5&&distance(origin,pos)<78.)env=mix(env,urban12(pos,N,ray,env,.119),.89*(1.-smoothstep(39.,78.,distance(origin,pos))));
  float peak=pow(max(dot(ray,sunlight),0.),380.)*sun7.x*(1.-sun7.z);
  vec3 tint=vec3(.041,.092,.101)*(.13+.87*sun7.x)+env*vec3(.66,.76,.78)+vec3(1.5,1.33,1.17)*peak;
  color=vec4(tint,clamp((data.x>100.?.177:.137)+.64*f+.042*dirt+.108*peak,.09,.87));return;
 }
 if(part==3&&abs(pos.y+486.86-.06*(pos.x+336.))<4.51&&abs(pos.x+336.)<78.&&(int(data.x+.5)<=1||int(data.x+.5)==66||int(data.x+.5)==67))col=vec3(.421,.42,.426);
 float rough=.76,metal=0.,relief12=0.;
 vec3 geom12=normal;
 int key=int(data.x+.5);
 bool slab=abs(normal.z)>.7;
 bool road=part==17&&key==0||part==3&&(key<2||key==66||key==67)||part==11&&key==65;
 bool glass=part==17&&(key==11||key==12||key==77||key==78||key>=111&&key<=115||key==131||key==132||key==149||key==198)||(part==14&&key>=128&&key<133)||(part==11&&(key==29||key>=53&&key<=56||key==59))||(part==4&&(int(data.y+.5)==4||int(data.y+.5)==6));
 bool pool=part==11&&key==62||part==3&&key==64;
 bool roof12=part==17&&(key==91||key==99||key==125||key==133);
 bool steel12=roof12||part==17&&(key==62||key==116||key==110||key==124||key==32||key==85||key==86||key==84||key==8)||part==14&&(key==10||key==13);
 bool auto12=part==15&&data.y>=4095.5&&(key==100||key>=106&&key<=111||key==65||key==71||key==72||key==73||key==74||key==76||key==79||key==80||key==87||key==88||key==92);
 bool isAd=part==17&&(key>=16&&key<=23||key==73||key==80||key==88||key>=138&&key<=149)||part==11&&key>=67&&key<=79;
 if((part==17&&!glass&&!isAd||part==14||part==1||part==3&&key!=64||part==11&&!isAd&&!glass&&!pool||part>=6&&part<=10)&&closeup>.02&&d7<185.){
  bool brick=(part==10&&(key==70||key==139||key==207))||(part==17&&(key>=117&&key<=120||key>=179&&key<=182))||(part==1||part==14)&&!slab&&col.r>col.g*1.28;
  int id7=road?0:slab?1:brick?3:part==1?4:part==11&&key==48?2:5;
  vec3 t=slab?vec3(1,0,0):normalize(vec3(-normal.y,normal.x,0.));
  vec3 b=cross(normal,t);
  vec2 st=vec2(dot(pos,t),dot(pos,b));
  // Keep UVs stable as face normals vary over sloping roads.
  if(slab)st=pos.xy;
  vec2 map7=st/(road?4.73:brick?2.25:3.32);
  if(eye7.w>.5&&walking==1&&d7<56.&&!steel12&&!glass){
   int channel=id7%3;
   vec3 heights=texture(skins7,vec3(map7,float(26+id7/3))).rgb;
   vec3 mid=id7<3?vec3(118.,114.,150.):vec3(64.,126.,184.);
   vec3 gain=id7<3?vec3(.15,.085,.018):vec3(.062,.065,.032);
   relief12=clamp((heights[channel]*255.-mid[channel])*gain[channel],-1.,1.)*(1.-smoothstep(19.,56.,d7));
   map7+=vec2(dot(V,t),dot(V,b))*relief12*(brick?.0035:.0014)/max(.32,abs(dot(normal,V)));
  }
  vec3 base=texture(skins7,vec3(map7,float(id7*2))).rgb;
  vec3 detail=texture(skins7,vec3(map7,float(id7*2+1))).rgb;
  float weight=(1.-smoothstep(48.,176.,d7))*(slab?.83:.58);
  float g=noise(st*.27+2.*noise(st*.14));
  col*=1.+weight*((base-.504)*1.18+.15*(g-.54));
  col*=1.+.12*min(0.,relief12)+.055*relief12;
  rough=clamp(mix(.68,detail.b,weight)-.09*relief12,.12,.985);
  if(eye7.w>.5)normal=normalize(normal+weight*((detail.x-.5)*t+(detail.y-.5)*b)*1.82);
  if(part==8&&key==22){
   float seam=abs(fract((pos.x+91.0396)/.775+.5)-.5);
   col=vec3(.738,.561,.52)*(.957+.127*g+.12*(noise(st*154.)-.5)-.517*(1.-smoothstep(.002,.007,seam)));rough=.34;
  }
  if(part==7&&key==58&&abs(pos.x+89.)<34.&&abs(pos.y+536.)<48.){
   vec2 q=pos.xy/vec2(.138,.282);
   vec2 cell=q+vec2(0.,.5*floor(q.x));
   vec2 gap=min(fract(cell),1.-fract(cell))*vec2(.138,.282);
   float fade=1.-smoothstep(.025,.136,length(fwidth(pos.xy)));
   col=mix(vec3(.54,.52,.5),col,.23)*(.95+.25*(g-.5)+(.48*(hash(floor(cell))-.5)-.59*(1.-smoothstep(.0008,.0063,min(gap.x,gap.y))))*fade);
  }
  if(road){
    float seam=abs(fract(.082*st.x+.191*g+.029*noise(st*2.))-.5);
    float strip=pos.y+486.86-.06*(pos.x+336.);
    float tyre=abs(abs(abs(strip)-1.64)-.74);
    float lane7=step(abs(strip),4.6)*step(abs(pos.x+336.),86.);
    col*=vec3(.936,.965,.987)*(1.-lane7*(.094*exp(-tyre*tyre*6.)+.25*(1.-smoothstep(.06,.47,abs(abs(strip)-4.45)))));
    col*=.956+.086*g-.21*(1.-smoothstep(.0004,.0021,seam))*smoothstep(.42,.63,g)*weight;
    float chip=noise(st*vec2(.244,.185)+.08)+.042*noise(st*4.738);
    col*=(1.-.139*smoothstep(.649,.669,chip)*weight-.118*(1.-smoothstep(.001,.007,abs(chip-.65))))*(.934+.154*noise(st*vec2(.301,1.719)));
  }
 }
 if(closeup>.02&&d7<155.){
   float influence=1.-smoothstep(68.,155.,d7);
   if(slab&&(part==0||part==3&&key==70||part==17&&key==67)){
    vec2 uv=mat2(.67,.742,-.742,.67)*pos.xy*.324;
    vec3 dirt=texture(skins7,vec3(uv*1.78,16.)).rgb;
    vec3 grass=texture(skins7,vec3(uv,12.)).rgb*vec3(.587,.772,.383);
    float f=smoothstep(.32,.71,.78*noise(pos.xy*.136)+.22*noise(pos.xy*1.09));
    col=mix(col,mix(dirt,grass,f),.824*influence);
   }
   if(part==5&&data.y<0.){
    vec3 bark=texture(skins7,vec3(dot(pos.xy,vec2(-normal.y,normal.x)),pos.z,18.)).rgb;
    col=mix(col,bark*vec3(.875,.781,.718),influence);
   }
   if(part==17&&(key==168||key==169||key==172)){
    vec2 q=mat2(.999391,-.034893,.034893,.999391)*(pos.xy-vec2(153.,-1106.));
    float s=.6*noise(q*.34)+.4*noise(q*2.47);
    vec2 wear=vec2((abs(q.x)-50.67)*1.4,q.y*.432);
    float worn=smoothstep(.153,.837,exp(-.342*dot(wear,wear))*(.34+.954*s));
    float blade=texture(skins7,vec3(q*.531,12.)).g-.5;
    col=mix(key==169?vec3(.268,.43,.189):vec3(.181,.344,.159),vec3(.369,.386,.196),.62*worn)*(1.07+.319*(s-.5)+.427*blade);
   }
   if(steel12){
    vec2 uv=slab?pos.xy:vec2(abs(geom12.x)>.71?pos.y:pos.x,pos.z);
    uv*=roof12?vec2(.317,.281):vec2(.467);
    vec3 sheet=texture(skins7,vec3(uv,roof12?24.:22.)).rgb;
    vec3 arm=texture(skins7,vec3(uv,roof12?29.:28.)).rgb;
    float bare=(1.-smoothstep(.1,.44,sheet.r-sheet.b))*smoothstep(.38,.94,arm.r);
    metal=clamp(arm.b+.57*bare,.018,.89)*influence;
    col*=mix(1.,(.30+1.36*sheet.g)*(.56+.44*arm.r),influence);
    rough=mix(rough,clamp(arm.g-.32*bare-.16*weather10.z,.23,.942),influence);
    if(eye7.w>.5){
     vec2 det=texture(skins7,vec3(uv,roof12?25.:23.)).rg-.5;
     vec3 tangent=slab?vec3(1,0,0):abs(geom12.x)>.71?vec3(0,1,0):vec3(1,0,0);
     normal=normalize(geom12+(det.x*tangent+det.y*(slab?vec3(0,1,0):vec3(0,0,1)))*influence);
    }
   }
 }
 if(part==5&&data.y>=0.){
   float leaf=noise(pos.xy*11.+pos.z*6.4);
   col=mix(col,vec3(.121,.249,.135),.39)*(.65+.58*leaf+.11*noise(pos.xz*18.));
 }
 if(glass){rough=.098+.081*noise(vec2(pos.x+pos.y,pos.z)*vec2(1.9,.25));}
 if(auto12){rough=.216-.064*weather10.z;metal=.184;}
 if(pool){rough=.085;col=vec3(.539,.693,.167);normal=normalize(normal+vec3(noise(pos.xy*6.)-.5,noise(pos.xy*11.)-.5,0.)*.087);}
 bool wet=geom12.z>.71&&!glass&&!pool&&!steel12&&(road||part==3||part==11||part==17&&(key<6||key==129));
 float puddle=wet?weather10.z*(.23+.77*smoothstep(.32,.72,noise(pos.xy*.39)+noise(pos.xy*2.8)*.17-.081*relief12)):0.;
 if(wet){
  normal=normalize(mix(normal,geom12,puddle*.85));
  rough=mix(rough,.317,weather10.z*.71);
  col*=1.-.14*weather10.z;
 }
 rough=mix(rough,.093,puddle);col*=1.-.28*puddle;
 float sun=clamp(dot(normal,sunlight),0.,1.);
 float f=mix(1.,shadow(),alt);
 float day=sun7.x,night=1.-day;
 vec3 amb=mix(vec3(.124,.175,.254),vec3(.612,.663,.729),day)*(.823+.177*normal.z);
 vec3 direct=mix(vec3(.671,.602,.486),vec3(1.,.538,.236),sun7.y)*(1.-.92*sun7.z)*day;
 vec3 shade=amb+direct*sun*f+vec3(.104,.089,.067)*sun7.z*day;
 if(part==3&&abs(pos.x+369.)<1.58&&abs(pos.y+488.84)<4.65&&fract((pos.y+488.84)*1.23)<.47)col=mix(col,vec3(.82,.801,.73),.65+.19*noise(pos.xy*18.));
 if(part==0||part==3)shade*=.885+.115*f;
 if(part==5)shade+=.055*day;
 if(part==14){
   float grain8=noise(pos.xy*.29)+noise(pos.xy*2.7)*.51;
   if((abs(pos.y)>57.||abs(pos.x)>220.)&&abs(pos.y)<420.&&pos.z>1.&&col.g>col.r*1.02&&col.g>col.b)col=vec3(.195,.288,.152)*(.59+.53*grain8+.221*noise(pos.xy*5.));
   if(pos.z<.021&&abs(pos.x)<173.&&abs(pos.y)<119.)col=mix(vec3(.275,.324,.18),vec3(.495,.428,.342),smoothstep(.26,1.17,grain8));
   if(abs(pos.y+17.)<9.&&pos.z<.36)col*=.65+.34*noise(pos.xy*5.19);
  }
  if(part!=5&&pos.x>52.&&pos.x<253.&&abs(pos.y+1106.)<47.&&pos.z<26.){
   if(col.g>col.r*1.055&&col.g>col.b*1.08)col*=vec3(.54,.811,.66)*(.926+.117*noise(pos.xy*.54));
   if(col.r>col.g*1.4)col*=vec3(1.03,.71,.829);
  }
  if(clay==1)col=vec3(.798,.792,.766);
 vec3 a=col*shade;
 if(part==15&&clay==0&&data.y<4095.5){
   int l11=int(data.y+.5)/32;
   vec3 R=reflect(-V,normal);float f11=pow(1.-abs(dot(V,normal)),4.);
   vec3 env=mix(vec3(.117,.142,.148)*(.24+.76*day),sky7(R),smoothstep(-.163,.23,R.z));
   if(key==0||key==1||key==3||key==5||key==16){
    if(eye7.w>1.5&&d7<78.)env=urban12(pos,normal,R,env,.18);
    a=mix(a,env,.071+(key==1||key==3||key==16?.17:.0)+.44*f11);
    a+=direct*pow(max(.0,dot(R,sunlight)),154.)*.68;
   }
   if(l11>0&&(key==14||key==6))a+=col*(.22+.78*night);
   if(l11>0&&key==15)a+=col*(l11>=3?1.83:.5);
 }
 if(clay==0&&(glass||pool||steel12||auto12||puddle>.05)){
    vec3 ray=reflect(-V,normal);
    float fres=pow(1.-clamp(dot(normal,V),0.,1.),5.);
    float spec=pow(max(dot(ray,sunlight),0.),min(340.,2./max(.004,rough*rough)));
    vec3 refl=sky7(ray);
    refl=mix(vec3(.137,.159,.155)*(.32+.68*day),refl,smoothstep(-.095,.2,ray.z));
    if(walking==1&&d7<87.&&eye7.w>.5&&(glass||pool||auto12||steel12||puddle>.24)){
     float mask=(1.-smoothstep(43.,87.,d7))*(wet?smoothstep(.24,.79,puddle):1.);
     refl=mix(refl,urban12(pos,geom12,ray,refl,rough),mask);
    }
    float f0=glass?.187:pool?.12:wet?.161:auto12?.092:.049+.42*metal;
    float weight=(f0+(1.-f0)*fres)*(1.-rough*.69)*(wet?puddle:1.);
    a=mix(a,refl,clamp(weight,0.,.835))+direct*spec*(1.-rough)*.73*f*(wet?puddle:1.);
 }
 if(night>.01&&clay==0){
   if(glass&&hash(floor(vec2((pos.x+pos.y)/2.9,pos.z/3.)))>.486)a+=vec3(.79,.543,.284)*night*.74;
   if(isAd||part==11&&(key==6||key==7))a+=col*night*.71;
   if(abs(pos.y+507.)<9.&&abs(pos.x+336.)<28.){
    vec3 p=pos-vec3(-336.,-506.2,6.34);
    float dx=mod(p.x+2.1,4.2)-2.1;
    float lit=exp(-.105*dx*dx-.095*p.y*p.y-.122*p.z*p.z);
    a+=night*vec3(1.,.623,.287)*lit*(.91*col+.132);
    if(abs(p.x)<5.4&&p.z>.13&&p.z<1.55&&col.r>col.g*1.85)a+=night*vec3(.56,.117,.023)*(.39+.61*sun);
   }
   if(abs(pos.y+491.)<21.&&abs(pos.x+336.)<120.){
    float x=mod(pos.x+345.,25.)-12.5;
    float y=abs(pos.y+486.86-.06*(pos.x+336.))-6.;
    a+=vec3(1.,.766,.482)*col*.68*night*exp(-.029*(x*x+y*y));
   }
 }
 if(part==14&&key>=128&&normal.z<.2&&abs(pos.y+481.)<25.&&pos.x> -435.&&pos.x< -270.&&pos.z<15.)a+=night*col*.41;
 if(part==14&&key>=128&&key<133&&normal.z<.2){
  float evening=1.-sun7.x;
  a+=vec3(.65,.392,.177)*evening*step(.57,hash(floor(pos.xy*.26)+floor(pos.z*.29)));
 }
 if(cycling10>.5&&walking==1&&slab&&d7<19.){
   vec3 light10=view*(pos-origin);
   float along=-light10.z;
   float rad10=light10.x/(.66+.25*max(0.,along));
   a+=night*vec3(.88,.84,.69)*(.085+col)*exp(-rad10*rad10-.023*(along-5.)*(along-5.))*smoothstep(1.,2.,along);
 }
 if(part==15&&data.y>=4095.5&&key>=103&&key<=105)a+=col*(.27+.85*night);
 if(part==15&&data.y>=4255.&&(key==72||key==73||key==74||key==15&&localPos11.z>2.29))a+=col*.584;
 if(part==15&&data.y>=4128.&&data.y<4191.&&(key<65||key==72||key==73))a+=col*.57;
 if(part==12&&data.y>0.)a+=data.y*col;
 if((part==0||part==3&&key==70)&&d7<145.){
  vec3 bt=texture(skins7,vec3(pos.xy/4.37,2.)).rgb;
  float unpaved=smoothstep(.31,.63,noise(pos.xy*.16)*.61+noise(pos.xy*.048)*.39);
  a*=vec3(.88,.914,.93)*(.79+.37*bt+.115*noise(pos.xy*.54));
  a=mix(a,a*vec3(.57,.674,.569),.67*unpaved);
 }
 if(part==11&&key==48)a*=vec3(.872,.817,.812);
 if(walking==1&&slab&&(part==0||part==3||(part==11&&(key==65||key==50||key==48))||(part==17&&(key<=5||key==67||key==129||key>=81&&key<=83||key>=161&&key<=162||key>=168&&key<=177||key>=187&&key<=190||key==202||key==201||key==105)))){
  vec2 delta=pos.xy-contactOrigin11;
  float rim=max(abs(delta.x),abs(delta.y));
  if(rim<64.){
   vec4 field=textureLod(contact11,.5+delta/128.,0.)*(1.-smoothstep(49.,64.,rim));
   a*=1.-.612*field.a;
   a+=field.rgb*night*(.157+.612*col)*(1.-.38*field.a);
  }
 }
 // Diffuse sky occlusion beneath the two joined canopies of the lot 4 office.
 // The bounds are in the same metre frame as minehall11. Both open sides admit skylight.
 if(abs(pos.x+543.)<11.&&abs(pos.y-391.)<13.&&pos.z<8.18){
  vec2 d51=pos.xy-vec2(-548.47,389.77);
  vec3 b51=vec3(dot(d51,vec2(.022998,-.999735)),dot(d51,vec2(.999735,.022998)),pos.z-3.281);
  float cov51=min(16.357-b51.y,max(min(b51.y,5.76-abs(b51.x-1.35)),min(b51.y-2.58,3.54-abs(b51.x+6.254))));
  float gap51=max(0.,4.71-b51.z);
  float occ51=smoothstep(-.58-.29*gap51,1.+gap51*.78,cov51)*(1.-smoothstep(4.7,4.85,b51.z));
  float port51=(1.-smoothstep(.617,.692,length(b51.xz-vec2(4.7474,2.8737))))*(1.-smoothstep(.217,.245,abs(b51.y)));
  a*=mix(vec3(1.),vec3(.412,.428,.462),occ51)*(1.-port51*.753);
  if(abs(b51.z-.392)<.035&&cov51>-.1){
   float dust51=.184*noise(77.*b51.xy)+.214*noise(1.08*b51.xy)+.108*noise(19.*b51.xy);
   a*=vec3(.585,.576,.563)+dust51;
  }
 }
 if(clay==0)a=(a-.37)*(1.+.068*day)+.37;
 vec3 fog=mix(vec3(.064,.093,.145),vec3(.796,.84,.875),day);
 if(walking==1){
  float veil=1.-exp(-.016*weather10.x*max(0.,d7-4.));
  a=mix(a,fog,max(veil,.865*smoothstep(58.,mix(637.,214.,sun7.z),d7)));
 }
 a=mix(a,fog,.018+.069*(1.-alt));
 color=vec4(clamp(rain7(a),0.,1.),1.);
}

`;

// Stable triangle groups. The map view and ID picking still draw the complete index
// buffer. Runtime visibility only removes whole groups outside the protected frustum.
function divideGeometry11(points,stride,indices,extent,stop=indices.length){
 const rows=new Map(),index=new Int32Array(stop/3),areas=[];
 for(let i=0;i<stop;i+=3){
  const a=indices[i]*stride,b=indices[i+1]*stride,c=indices[i+2]*stride;
  const x=points[a]+points[b]+points[c],y=points[a+1]+points[b+1]+points[c+1];
  const key=Math.floor(x/(extent*3))*8192+Math.floor(y/(extent*3));
  let row=rows.get(key);
  if(!row){
   row=[1e6,1e6,-1e6,-1e6,0,areas.length,0,1e6,-1e6];rows.set(key,row);areas.push(row)
  }
  row[0]=Math.min(row[0],points[a],points[b],points[c]);row[1]=Math.min(row[1],points[a+1],points[b+1],points[c+1]);
  row[2]=Math.max(row[2],points[a],points[b],points[c]);row[3]=Math.max(row[3],points[a+1],points[b+1],points[c+1]);
  row[7]=Math.min(row[7],points[a+2],points[b+2],points[c+2]);row[8]=Math.max(row[8],points[a+2],points[b+2],points[c+2]);
  row[4]+=3;index[i/3]=row[5]
 }
 const grouped=new Uint32Array(stop),ranges=[];let at=0;
 for(const r of areas){
  ranges.push([(r[0]+r[2])*.5,(r[1]+r[3])*.5,.5*Math.hypot(r[2]-r[0],r[3]-r[1])+1.8,at,r[4],r[7],r[8]]);
  r[6]=at;at+=r[4]
 }
 for(let j=0;j<index.length;j++){
  let r=areas[index[j]],p=r[6];grouped[p]=indices[j*3];grouped[p+1]=indices[j*3+1];grouped[p+2]=indices[j*3+2];r[6]+=3
 }
 indices.set(grouped);
 return ranges
}
function volumeFilter11(mirror,shadow,extent,lens,w,h){
 const a=Math.cos(heading)*(mirror?-1:1),b=Math.sin(heading)*(mirror?-1:1);
 const tangent=Math.min(3.2,1/Math.max(.19,mirror?.749:lens));
 const radiusScale=Math.sqrt(1+tangent*tangent),steep=Math.abs(elev)>.594||rig11.drone||fly8.has(spot6);
 const casterReach=extent*1.53+Math.min(222,57+extent*1.4);
 const eyeX=cx,eyeY=cy;
 return (x,y,r,range=Infinity)=>{
  const dx=x-eyeX,dy=y-eyeY,rr=dx*dx+dy*dy;
  if(shadow)return rr<=(casterReach+r)**2;
  if(rr>(range+r)**2)return false;
  if(steep&&(!mirror||rr<(r+106)**2))return true;
  const f=dx*a+dy*b;
  return f> -r-12&&Math.abs(dx*b-dy*a)<f*tangent+r*radiusScale+17
 }
}
// Add a conservative sphere to a streamed wall batch. Some source cells contain
// outliers crossing several streets, so do not use the nominal tile size alone.
function radius11(v,stride=5){
 let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
 for(let i=0;i<v.length;i+=stride){
  l=Math.min(l,v[i]);r=Math.max(r,v[i]);b=Math.min(b,v[i+1]);t=Math.max(t,v[i+1])
 }
 return [(l+r)/2,(t+b)/2,Math.hypot(r-l,t-b)*.5+3.3]
}

function init(g,buildings,triangles,roads,cover,pal,paves,idx2,plants,older,additional,front,fi,v6,f6,art,skin,leafGeometry,extra8,forest11,vehicles11,district11,P){
 const courtyardVehicles11=[(DISTRICT11.mopeds||[]).concat(DISTRICT11.epochs[0].mopeds||[]),DISTRICT11.mopeds||[]];
 const buf=new Float32Array(plants.length+SIX.plants.length*4+FLIGHTS8.plants.length*4);buf.set(plants);
 
 const bins7=new Map();
 for(let p of SIX.plants){let key=Math.floor(p[0]/14)*4096+Math.floor(p[1]/14);if(!bins7.has(key))bins7.set(key,[]);bins7.get(key).push(p)}
 let indexPlant7=plants.length/4;
 for(let ps of bins7.values()){
   const start=indexPlant7;
   ps.sort((a,b)=>b[3]-a[3]);for(let p of ps)buf.set(p,4*indexPlant7++);
   SURF.forest.push([ps[0][0],ps[0][1],start,ps.length,ps.filter(p=>p[3]>3).length,24])
 }
 const railPlant8=indexPlant7;
 if(indexPlant7===MAP9.instances)for(const [i,x,y]of MAP9.clip){
  if(Math.hypot(buf[4*i]-x,buf[4*i+1]-y)<.02){buf[4*i+3]=0;clipped9++}
 }
 for(let p of FLIGHTS8.plants)buf.set(p,indexPlant7++*4);
 plants=buf;
 const cut11=(DISTRICT11.cleared||[]).map(r=>{
   const u=r.map(p=>p[0]),v=r.map(p=>p[1]);
   return [Math.min(...u),Math.min(...v),Math.max(...u),Math.max(...v),r]
 });
 for(let i=0;i<buf.length;i+=4){
  const x=buf[i],y=buf[i+1];
  for(const [u,v,U,V,r]of cut11)if(x>=u&&x<=U&&y>=v&&y<=V){
   let inside=false;
   for(let m=0,l=r.length-1;m<r.length;l=m++){
    const [a,b]=r[m],[c,d]=r[l];
    if((b>y)!=(d>y)&&x<a+(y-b)*(c-a)/(d-b))inside=!inside;
   }
   if(inside){buf[i+3]=0;break}
  }
  if(x>108&&x<197&&y> -934&&y< -824||x> -63&&x< -34&&y< -499&&y> -635)buf[i+3]=0;
  if(x>-598&&x< -591&&((y>-314&&y< -307)||(y>-298.4&&y< -291)))buf[i+3]=0;
  if(x>-398.7&&x< -375.12&&y<center7(x)-3.4&&y>center7(x)-12.7)buf[i+3]=0;
  if(x>126.12&&x<136.56&&y>-1000.65&&y<-978.54)buf[i+3]=0;
  if((x>124.9&&x<135.6&&Math.abs(y+1019)<20&&buf[i+3]>1.25)||Math.abs(x+530.69)<4.93&&Math.abs(y+370.55)<6.97||Math.abs(x+336)<31&&y< -493&&y> -508&&buf[i+3]>2.5)buf[i+3]=0;
 }

 // Local terrace cuts beneath inferred blue roofs. Preserve the original array for the survey.
 const terrainSurvey11=new Float32Array(g);
 for(let [i,h]of DISTRICT11.adjust)g[3*i]=h;
 dz=g;
 const railReserve=new Map();
 for(const path of DISTRICT11.rail?.reserve||[])for(let i=1;i<path.length;i++){
  const [x,y]=path[i-1],[u,w]=path[i],dx=u-x,dy=w-y;
  const seg=[x,y,dx,dy,1./(dx*dx+dy*dy)];
  for(let a=Math.floor((Math.min(x,u)-4.58)/24);a<=Math.floor((Math.max(x,u)+4.58)/24);a++)
  for(let b=Math.floor((Math.min(y,w)-4.58)/24);b<=Math.floor((Math.max(y,w)+4.58)/24);b++){
   const id=(a<<14)+b;if(!railReserve.has(id))railReserve.set(id,[]);railReserve.get(id).push(seg)
  }
 }
 function onTrack(x,y,r){
  const path=railReserve.get((Math.floor(x/24)<<14)+Math.floor(y/24));
  if(!path)return false;
  return path.some(([a,b,h,k,m])=>{let t=Math.max(0,Math.min(1,((x-a)*h+(y-b)*k)*m));return (x-a-t*h)**2+(y-b-t*k)**2<r*r})
 }
 for(let i=0;i<railPlant8*4;i+=4){
  const x=buf[i],y=buf[i+1],u=(x-153)*.99939+(y+1106)*.03489,w=-(x-153)*.03489+(y+1106)*.99939;
  if(DISTRICT11.packages?.includes('square')&&((x>-39.6&&x< -16.87&&y>-636&&y< -505)||(x>-155.331&&x< -51&&y>-652&&y< -514)))buf[i+3]=0;
  if(x< -1800&&x> -3045&&y<9300&&y> -3350){
   const rows=DISTRICT11.rail?.viaduct?.piers;
   if(rows){
    let a=0,b=rows.length-1;
    while(b>a+1){let m=(a+b)>>1;if(rows[m][2]>y)b=m;else a=m}
    const q=rows[a],p=rows[b],t=(y-q[2])/(p[2]-q[2]);
    if(Math.abs(x-q[1]-(p[1]-q[1])*t)<10.75&&buf[i+2]+buf[i+3]>q[3]-4.19)buf[i+3]=0
   }
  }
  if(x< -710&&x> -2410&&y<35&&y> -881){
   if(onTrack(x,y,buf[i+3]>1.2?4.48:2.02))buf[i+3]=0;
   else buf[i+2]=ground(x,y)-.04
  }
  if(x< -805&&x> -990&&Math.abs(y+300)<121){
   const u=(x+927.75)*.889+.458*(y+298.64),v=-(x+927.75)*.458+.889*(y+298.64);
   if(u>-37&&u<95&&v>-31&&v<39||Math.hypot(x+965.96,y+324.42)<3.55)buf[i+3]=0
  }
  if(x< -1020&&x> -1590&&Math.abs(y+512)<203){
    const north=(x+1307.4)*.90775+(y+513.2)*.41951,west=-(x+1307.4)*.41951+(y+513.2)*.90775;
    if(north>-147&&north<157&&west> -65&&west<53||Math.abs(north-73.8)<4.18&&west>51&&west<150)buf[i+3]=0;
    else buf[i+2]=ground(x,y)-.04
  }
  if(Math.abs(u)<30&&w>41&&w<53||Math.hypot(Math.max(0,Math.abs(u)-43),w)<45.1)buf[i+3]=0
 }
 for(let j=0;j<railPlant8;j++){
  let i=j*4,x=plants[i],y=plants[i+1],h=plants[i+3];
  if(h<.01)continue;
  const z=ground(x,y);
  // Correct open-ground trunks suspended above the parking strip. Keep raised planters.
  if(Math.abs(x+336)<48&&Math.abs(y+480)<8&&plants[i+2]-z>1.6)plants[i+3]=0;
  if(Math.abs(x+336)<38&&Math.abs(y+491)<9.6&&h>2.4)plants[i+3]=0;
  if((x> -190.6&&x< -12&&y> -477.46&&y< -389.3)||(x> -63&&x< -24&&y>-389.3&&y< -346)||(x> -137&&x< -62&&y> -390&&y< -284)){plants[i+3]=0;continue}
  if(x>635.88&&x<649.66&&y> -1010&&y< -992.7){plants[i+3]=0;continue}
  if(x>563&&x<653&&y< -1008&&y> -1116){plants[i+3]=0;continue}
  if(x>462&&x<1133&&y< -969&&y> -1277){if(DISTRICT11.inferred.some(([k,p])=>boundaryDistance9(x,y,[p])<.76))plants[i+3]=0;else plants[i+2]=z-.04}
  if(h>2.5&&Math.abs(plants[i+2]-z)<1.28)plants[i+2]=Math.min(plants[i+2],z+.062);
 }
 // Last vehicle in the V7 market batch shares its range with a 1,368-index
 // architectural detail. Split it without changing the survey's draw order.
 const bundled11=SIX.ranges.find(r=>r[3]===3357618&&r[4]===9072);
 if(bundled11){
  bundled11[4]=1368;
  SIX.ranges.push([-362.38,-478.63,3.517,bundled11[3]+1368,7704])
 }
 // The original grass and old rail ribbons were exported before grading and
 // would otherwise cover the 3D rails. Apply the same local cut to their vertices.
 for(let i=0;i<paves.length;i+=4){
  const x=paves[i],y=paves[i+1],k=paves[i+3];
  // The generic V4 lighting interval put a lamp in the gate sightline at 21.17 s.
  if(k>=10&&k<=13&&x>201.1&&x<206.8&&y> -910.6&&y< -905.4){paves[i]+=1.513;paves[i+1]-=8.06;paves[i+2]+=.707;}
  // A draped rail symbol crosses the top of the tunnel in the source layer.
  // In the walk it is replaced by the actual deck and its below-ground approach.
  if(k===68&&x< -1800&&x> -3110&&y> -3350){
   const rows=DISTRICT11.rail?.viaduct?.piers;
   if(rows){
    let a=0,b=rows.length-1;
    while(b>a+1){const m=(a+b)>>1;if(rows[m][2]>y)b=m;else a=m}
    const q=rows[a],p=rows[b],t=(y-q[2])/(p[2]-q[2]);
    if(Math.abs(x-q[1]-(p[1]-q[1])*t)<(t>1?78:18))paves[i+2]=ground(x,y)-.24;
   }
  }
  if(k===66&&x< -1706&&x> -1767&&y> -468&&y< -447)paves[i+2]=ground(x,y)-.13;
  if((k===68||k===70)&&x< -703&&x> -2410&&y> -843&&y<65){
   const h=ground(x,y);paves[i+2]=Math.min(paves[i+2],h+(k===70?.012:.044));
  }
 }
 prepare7(paves,idx2,buf.subarray(0,4*railPlant8),v6,f6,additional[EXTRA.findIndex(t=>t.part===7)],onTrack);
 const G=gl;G.useProgram(P);
 const loc={};for(let n of ['part','origin','scale','view','sun','sunlight','shadowSize','pass','sel','mode','check','imageTex','depthTex','historic','cutoff','walking','fused','clay'])loc[n]=G.getUniformLocation(P,n);
 // Alternate survey/modern building index sets share immutable vertex storage.
 // Evictable street chunks and changing actors still own their buffers.
 const sharedTown11=new WeakMap();
 let bufferCapture=null;function buffer(target,data){
  const shared=!bufferCapture&&(data===buildings||data===idx);
  if(shared&&sharedTown11.has(data)){G.bindBuffer(target,sharedTown11.get(data));return}
  let b=G.createBuffer();if(shared)sharedTown11.set(data,b);if(bufferCapture)bufferCapture.push(b);G.bindBuffer(target,b);G.bufferData(target,data,G.STATIC_DRAW)}
 const sources7=new WeakMap();function vao(data,stride,inds){
  const v=G.createVertexArray();G.bindVertexArray(v);
  buffer(G.ARRAY_BUFFER,data);G.enableVertexAttribArray(0);G.vertexAttribPointer(0,3,G.FLOAT,false,stride*4,0);
  if(stride>3){G.enableVertexAttribArray(1);G.vertexAttribPointer(1,Math.min(stride-3,2),G.FLOAT,false,stride*4,12)}
  if(inds)buffer(G.ELEMENT_ARRAY_BUFFER,inds);
  sources7.set(v,{a:data,i:inds,stride,gl:stride===8?G.getParameter(G.ARRAY_BUFFER_BINDING):null});G.bindVertexArray(null);return v;
 }
 const idx=new Uint32Array(936*710*6),tiles=[];let start=0;
 for(let y=0;y<710;y+=32)for(let x=0;x<936;x+=32){
  const k=start;
  for(let j=y;j<Math.min(710,y+32);j++)for(let i=x;i<Math.min(936,x+32);i++){
   let n=j*937+i;
   idx[start++]=n;idx[start++]=n+1;idx[start++]=n+938;
   idx[start++]=n;idx[start++]=n+938;idx[start++]=n+937;
  }
  tiles.push([x*25-9800,y*25-2950,k*4,start-k]);
 }
 const surveyLand11=vao(terrainSurvey11,3,idx);

 const pavementTiles11=divideGeometry11(paves,4,idx2,458,SURF.roads[0][2]);
 const land=vao(g,3,idx),houses=vao(buildings,5,triangles),lines=vao(roads,4,null);
 G.enable(G.DEPTH_TEST);G.disable(G.DITHER);G.depthFunc(G.LEQUAL);
 G.uniform1i(loc.imageTex,0);G.uniform1i(loc.depthTex,1);
 const tex=G.TEXTURE_2D,fbo=G.FRAMEBUFFER,shadow=G.createTexture(),frame=G.createFramebuffer();
 G.activeTexture(G.TEXTURE1);G.bindTexture(tex,shadow);
 G.texStorage2D(tex,1,G.DEPTH_COMPONENT24,2048,2048);
 for(let [p,v] of [[G.TEXTURE_MIN_FILTER,G.LINEAR],[G.TEXTURE_MAG_FILTER,G.LINEAR],[G.TEXTURE_WRAP_S,G.CLAMP_TO_EDGE],[G.TEXTURE_WRAP_T,G.CLAMP_TO_EDGE],[G.TEXTURE_COMPARE_MODE,G.COMPARE_REF_TO_TEXTURE],[G.TEXTURE_COMPARE_FUNC,G.LEQUAL]])G.texParameteri(tex,p,v);
 G.bindFramebuffer(fbo,frame);G.framebufferTexture2D(fbo,G.DEPTH_ATTACHMENT,tex,shadow,0);
 G.drawBuffers([G.NONE]);G.readBuffer(G.NONE);
 if(G.checkFramebufferStatus(fbo)!==G.FRAMEBUFFER_COMPLETE)throw Error('shadow buffer');
 G.bindFramebuffer(fbo,null);G.activeTexture(G.TEXTURE0);
 sat=G.createTexture();G.bindTexture(tex,sat);
 G.texImage2D(tex,0,G.RGBA,1,1,0,G.RGBA,G.UNSIGNED_BYTE,new Uint8Array([121,139,95,255]));
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);
 // A stable oblique light, projected in the same local metric frame.
 const atm=G.getUniformLocation(P,'sun7'),eye=G.getUniformLocation(P,'eye7');
 function lighting7(W,H){
  const {day,warm,light:S}=itsSun11();
  G.uniform4f(atm,day,warm,climate10.cloud,climate10.rain);
  G.uniform4f(eye,W,H,climate10.clock,quality7);
  G.uniform1f(G.getUniformLocation(P,'cycling10'),+ride10.bike);G.uniform3f(G.getUniformLocation(P,'weather10'),climate10.mist,climate10.wind,climate10.wet);
  const d=Math.hypot(S[0],S[1]),u=[-S[1]/d,S[0]/d,0],v=[-S[2]*S[0]/d,-S[2]*S[1]/d,d];
 G.uniform3fv(loc.sunlight,S);G.uniformMatrix3fv(loc.sun,false,[u[0],v[0],-S[0],u[1],v[1],-S[1],u[2],v[2],-S[2]]);
 
 }
 const selectFrame=G.createFramebuffer();G.bindFramebuffer(fbo,selectFrame);
 for(const [slot,format] of [[G.COLOR_ATTACHMENT0,G.RGBA8],[G.DEPTH_ATTACHMENT,G.DEPTH_COMPONENT24]]){
   const rb=G.createRenderbuffer();G.bindRenderbuffer(G.RENDERBUFFER,rb);
   G.renderbufferStorage(G.RENDERBUFFER,format,1,1);G.framebufferRenderbuffer(fbo,slot,G.RENDERBUFFER,rb);
 }
 if(G.checkFramebufferStatus(fbo)!==G.FRAMEBUFFER_COMPLETE)throw Error("pick buffer");
 G.bindFramebuffer(fbo,null);
  const textures=(unit,w,h,data,mipmap=false)=>{
   G.activeTexture(G.TEXTURE0+unit);const texture=G.createTexture();G.bindTexture(G.TEXTURE_2D,texture);
   if(mipmap)G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,data);
   else G.texImage2D(G.TEXTURE_2D,0,G.RGBA,w,h,0,G.RGBA,G.UNSIGNED_BYTE,data);
   if(mipmap)G.generateMipmap(G.TEXTURE_2D);
   G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,mipmap?G.LINEAR:G.NEAREST);
   G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,mipmap?G.LINEAR_MIPMAP_LINEAR:G.NEAREST);
   for(let e of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,e,G.CLAMP_TO_EDGE);
 };
 // Reuse the measured height field in WebGL. Two-metre cells keep the
 // secondary copy to 4 MiB. Filter the four source heights per cell once.
 const city12=new Uint8Array(1024*1024*4),heights12=HORIZON11.sky;
 for(let y=0;y<1024;y++)for(let x=0;x<1024;x++){
  const j=(y*1024+x)*4,i=y*16384+x*8;
  for(let k=0;k<3;k++)city12[j+k]=(heights12[i+k]+heights12[i+4+k]+heights12[i+8192+k]+heights12[i+8196+k]+2)>>2
 }
 textures(9,1024,1024,city12);
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'skyline12'),9);
 G.activeTexture(G.TEXTURE7);G.bindTexture(tex,G.createTexture());
 G.texImage2D(tex,0,G.RGBA8,800,800,0,G.RGBA,G.UNSIGNED_BYTE,HABITAT11.coeff);
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'habitat11'),7);
 const consoleGL11=G.createTexture();let instrumentEpochGL11=-1;
 G.activeTexture(G.TEXTURE8);G.bindTexture(tex,consoleGL11);
 G.texImage2D(tex,0,G.RGBA8,640,400,0,G.RGBA,G.UNSIGNED_BYTE,null);
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'console11'),8);
 // Keep only the upper part of the last lit street frame on wet WebGL
 // streets. Camera reprojection uses the previous pose, never a screen flip.
 textures(10,1,1,new Uint8Array(4));
 G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
 G.uniform1i(G.getUniformLocation(P,'streetFrame12'),10);
 const prevEye12=G.getUniformLocation(P,'prevEye12'),prevLens12=G.getUniformLocation(P,'prevLens12');
 const prevBasis12=G.getUniformLocation(P,'prevBasis12');
 let last12=null,frameWidth12=1,frameHeight12=1;
 function streetHistory12(W,H,lens,basis){
  const enabled=quality7===2&&walking&&!historic&&!clay&&!rail8()&&climate10.wet>.06&&!optics11.capturing;
  const h=Math.ceil(H*.63);
  if(!enabled){last12=null;return}
  G.activeTexture(G.TEXTURE10);
  if(frameWidth12!==W||frameHeight12!==h){
   // The game requests an opaque RGB canvas. A copy to RGBA8 is invalid
   // on WebGL implementations that expose RGB8 for this framebuffer.
   G.texImage2D(tex,0,G.RGB8,W,h,0,G.RGB,G.UNSIGNED_BYTE,null);
   frameWidth12=W;frameHeight12=h
  }
  G.copyTexSubImage2D(tex,0,0,0,0,H-h,W,h);
  G.activeTexture(G.TEXTURE0);
  G.uniform4f(prevEye12,cx,cy,cz,H/h);
  G.uniform2f(prevLens12,lens*H/W,lens);
  G.uniformMatrix3fv(prevBasis12,false,basis);
  last12={x:cx,y:cy,z:cz,fused}
 }
 const arr=G.TEXTURE_2D_ARRAY;
 G.activeTexture(G.TEXTURE5);G.bindTexture(arr,G.createTexture());
 G.texStorage3D(arr,10,G.RGBA8,768,768,skin.length);
 skin.forEach((im,i)=>G.texSubImage3D(arr,0,0,0,i,768,768,1,G.RGBA,G.UNSIGNED_BYTE,im));
 G.generateMipmap(arr);G.texParameteri(arr,G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR);
 let an=G.getExtension('EXT_texture_filter_anisotropic');if(an)G.texParameterf(arr,an.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,G.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
 G.uniform1i(G.getUniformLocation(P,'skins7'),5);
 textures(2,0,0,cover,true);textures(4,0,0,art,true);G.uniform1i(G.getUniformLocation(P,'signboard'),4);
 if(typeof OLD!=='undefined')OLD.colors.forEach((hex,i)=>{for(let c=0;c<3;c++)pal[127*1024+i*4+c]=parseInt(hex.slice(c*2,c*2+2),16)});
 const more=EXTRA.map((o,i)=>{
    o.colors.forEach((hex,j)=>{for(let c=0;c<3;c++)pal[(121+o.part)*1024+j*4+c]=parseInt(hex.slice(c*2,c*2+2),16)});
    const v=additional[i];
    if(o.part===9)v.fill(0,21348*4,24048*4);
    if(o.part===8)for(let j=0;j<37158*4;j+=4)if(v[j+3]>=6&&v[j+3]<=11)v[j]=v[j+1]=v[j+2]=0;
    if(o.part===8)for(const [,start,end]of DISTRICT11.plates||[])v.fill(0,start*4,end*4);
    if(o.part===7){
     v.fill(0,5265*4,67365*4);
       v.fill(0,159282*4,171354*4);
     // Secure the flagpole on top of the hospital canopy, clear of both opening doors.
     for(let j=124173*4;j<154782*4;j+=4)if(v[j+3]===55&&v[j+2]<15.21)v[j+2]=15.21;
     // Each 8-sided legacy hedge prism is replaced by an instanced scan on the same bed.
     for(let j=176316*4;j<v.length;j+=4)if(v[j+3]>=83&&v[j+3]<=86)v[j]=v[j+1]=v[j+2]=0;
    }
    if(o.part===7)v.fill(0,174006*4,176316*4);if(o.part===7)for(let k=1557;k<1647;k++)if(Math.abs(v[k*4]+530)<8&&Math.abs(v[k*4+1]+364)<4)v[k*4+1]-=13.6;return [o.part,vao(v,4,null),v.length/4]
 });
 const sixMesh=vao(v6,4,f6);

 const streetTiles11=DISTRICT11.ranges;
 // The clear storefront panes have no shadow or picking pass. They share their
 // block's residency with the jambs and the goods behind them.
 const glazedTiles14=streetTiles11.filter(row=>row[6]===4);
 // Save the survey's 14453 packed top heights and storey counts before inserting
 // vehicle body and clothing swatches in rows 141 through 143.
 pal.copyWithin(198*1024,140*1024,197*1024);
 function streetVisible11(x,y,r,far){
  if(!walking)return span<1160&&span<far*4.12&&visible(x,y,r);
  const reach=far*(ultra11?1.49:[.64,.856,1][quality7]);
  return (cx-x)**2+(cy-y)**2<(r+reach)**2&&(far>350||visible(x,y,r))
 }
 const meshes8=extra8.map(([v,f])=>vao(v,4,f));
 FLIGHTS8.colors.forEach((h,j)=>{for(let c=0;c<3;c++)pal[135*1024+j*4+c]=parseInt(h.slice(2*c,2*c+2),16)});
 SIX.colors.forEach((h,j)=>{for(let c=0;c<3;c++)pal[132*1024+j*4+c]=parseInt(h.slice(2*c,2*c+2),16)});
 // Remove only the old simplified canopy shells. Each position has a living instance.
 for(let j=0;j<fi.length;j+=3){
   const k=front[fi[j]*4+3];if(k>=45&&k<=56)fi[j]=fi[j+1]=fi[j+2]=0
 }
 const palaceMesh=vao(front,4,fi);
 (["d4bda4", "b3a698", "5c4b42", "b7afa2", "6b3727", "39494c", "343d3f", "49504c", "414c51", "997d66", "293232", "211c1b", "623122", "994737", "ac8648", "c6b5a3", "d0ad88", "e7dfcf", "d2cbbe", "e3dbcd", "d9d1c3", "d0c7b9", "5c5a57", "c03922", "78452f", "eac294", "d4b29d", "c5b097", "e5d0b8", "d1bd99", "d7cdbb", "ac7640", "b18e52", "86704c", "8d5537", "916f39", "b4ad9e", "746958", "ada596", "bfb8a9", "493726", "bcac99", "cfbaa5", "c4b39d", "67665a", "344825", "6c802e", "506225", "3a512a", "314622", "718040", "586e30", "485625", "61543a", "e3a097", "d2736a", "c06567", "646122", "78603e", "645025", "60452e", "856431", "9c782a", "aa8c4e", "244125", "7d9138", "22381d", "52652c", "476625", "354c1b", "8d5746", "47453d", "615550", "383830", "8e887e", "566664", "453633", "595b4c", "665849", "756553", "865541", "84533d", "854b3b", "844f3c", "73503d", "a49582", "89583d", "764838", "5c6054", "8f8973", "777767", "9d917a", "887854", "a8a083", "837462", "768073", "643936", "b3afa1", "47433c", "392d25", "6e4338", "896245", "997451", "354744", "585758", "a13d2d", "46657a", "716c5e", "34322b", "332823", "bcac89", "4e5648", "415052", "4f4d46", "45423f", "45403b", "514b42", "4b4942", "674433", "725140", "6f4c35", "5f4636", "4b3c31", "493e37", "52504a", "807966", "766f61", "8e7861", "938470", "272e2b", "312c27", "38312b", "272725", "797771", "342c27", "cdc2a5", "c47764", "738999", "e2dbcc", "925c45", "615546", "742b1a", "cdc0a3", "386347", "a8a27e", "71684f", "696049", "665349", "9a8f73", "4c634d", "b3a589", "838476", "ffe0a7", "735436", "b59155", "c7ac7a", "984824", "37513e", "78553f", "998e68", "a34829", "554b37", "a87c4f", "5e4536", "887155", "49534f", "ad9344", "c4a761", "622721", "76332f", "654439", "9c2927", "b98132", "997253", "517673", "45705c", "e1d9ae", "355046", "bbb28a", "43664d", "886344", "e9ddbc", "823830", "6a5342", "584534", "abc2ba", "544630", "39472f", "d4c5a1", "493029", "573c32", "84745d", "38455d", "742e2d", "634437", "734f39", "774937", "4b5a49", "6c302e", "5e3b2f", "a18b70", "918071", "b39e7c", "af997e", "9b9e8e", "8c291f", "882b21", "9e6954", "46504c", "89261b", "252425", "a59d91", "30372f", "787e7e", "28221f", "413129", "272822", "a79d8f", "ab9d88", "928272", "484637", "3a3731", "9f9a86", "665f50", "b2ab9b", "282523", "897453", "905035", "bca076", "54643c", "38291f", "987452", "7f694e", "48644a", "b79c7b", "67513b", "c2854f", "edd4aa", "3a5140", "59633b"]).forEach((hex,j)=>{for(let c=0;c<3;c++)pal[131*1024+j*4+c]=parseInt(hex.slice(c*2,c*2+2),16)});
 for(const [row,colors] of [[138,DISTRICT11.colors],[143,PEOPLE11.colors],[141,FLEET11.colors],[142,['dadcdc','212731','979fa4','2a4261','57615e','516b74','805a49','92231c','c7beb2','d7dbdf']]]){
  colors.forEach((h,j)=>{for(let c=0;c<3;c++)pal[1024*row+4*j+c]=parseInt(h.slice(2*c,2*c+2),16)});
 }
 SIDECOLORS.forEach((h,i)=>{for(let c=0;c<3;c++)pal[(200+i)*4+c]=parseInt(h.slice(c*2,c*2+2),16)});textures(3,256,256,pal);
 G.uniform1i(G.getUniformLocation(P,'coverTex'),2);G.uniform1i(G.getUniformLocation(P,'atlas'),3);G.activeTexture(G.TEXTURE0);
 const groundParts=vao(paves,4,idx2),office=older.length?vao(older,4,null):null;
 // Separate instancing buffers reuse a small set of deterministic crown lobes.
 function plant(lod){
  let d=[],seed=91612,rand=()=>((seed=(seed*16807)%2147483647)/2147483647);
  function ball(x,y,z,w,h,tn,rows,count,stem=false){
    let a=rand()*3;
    const rows0=[];
    for(let i=0;i<=rows;i++){
      let theta=PI*(i/rows-.5),row=[];
      for(let k=0;k<count;k++){
       let p=k*2*PI/count+a+(!stem?i*.33:0),r=w*(stem?1:Math.cos(theta)*(.78+rand()*.4));
       row.push([x+r*Math.cos(p),y+r*Math.sin(p),z+h*Math.sin(theta),tn])
      }rows0.push(row)
    }
    for(let i=0;i<rows;i++)for(let k=0;k<count;k++){
     let j=(k+1)%count,u=rows0[i],v=rows0[i+1];
     if(i||stem)d.push(...u[k],...u[j],...v[k]);
     if(i<rows-1||stem)d.push(...v[k],...u[j],...v[j]);
    }
  }
  ball(0,0,.28,.018,.31,-1,1,lod?7:4,true);
  ball(0,0,.664,lod===2?.225:.302,lod===2?.259:.343,.46,lod?5:3,lod?9:5);
  if(lod)for(let i=0;i<(lod>1?10:6);i++){
   let a=2.409*i,r=(lod===2?.193:.221)+rand()*.024;
   ball(Math.sin(a)*r,Math.cos(a)*r,.48+rand()*.3,.101+rand()*.097,.138+rand()*.085,rand(),lod>1?4:3,lod>1?7:5);
  }
  if(lod===2)for(let i=0;i<leafGeometry.length;i++)d.push(leafGeometry[i]);
 if(lod){
  for(let j=0;j<(lod===2?58:22);j++){
   const phi=j*2.39997,lift=rand()*1.76-.86,rad=.33*Math.sqrt(1-lift*lift),x=rad*Math.cos(phi),y=rad*Math.sin(phi),z=.666+.325*lift;
   const a=.041+.047*rand();
   ball(x,y,z,a,a*.87,.27+.69*rand(),3,4)
  }
 }
  return [vao(new Float32Array(d),4,null),d.length/4];
 }
 const canopy=[plant(0),plant(1),plant(2)],place=G.createBuffer();
 G.bindBuffer(G.ARRAY_BUFFER,place);G.bufferData(G.ARRAY_BUFFER,plants,G.STATIC_DRAW);
 for(let [v] of canopy){G.bindVertexArray(v);G.enableVertexAttribArray(2);G.vertexAttribDivisor(2,1)}
 G.bindVertexArray(null);
 const parts=new Map(),busy=new Set(),bad=new Set(),catalogue=new Map(SURF.tiles.map(t=>[t[0],t]));
 let queue=[],latest=[],total=0;
 const officeIDs=['HL-93C3E144F','HL-ECBC91A7F'].map(n=>ids.get(n)+1);
 let historic=false;
 // TypedArray.filter allocated a temporary boxed list for each entire-town index.
 function omitBuildings11(input,excluded){
  const mask=new Uint8Array(B.length+1);
  for(const id of excluded)mask[id]=1;
  const out=new Uint32Array(input.length);let n=0;
  for(let i=0;i<input.length;i++){
   const vertex=input[i];
   if(!mask[buildings[vertex*5+3]])out[n++]=vertex
  }
  return out.subarray(0,n)
 }
 const clean=omitBuildings11(triangles,officeIDs);
 const current=vao(buildings,5,clean);
 const rebuilt11=new Set(Object.keys(DISTRICT11.splits||{}).map(k=>ids.get(k)+1));
 const toHide=new Set([...SLIVERS].map(n=>ids.get(n)+1));
 const mainIndex=omitBuildings11(triangles,toHide);
 const walkShellIndices11=omitBuildings11(mainIndex,rebuilt11);
 const lightTiles11=divideGeometry11(buildings,5,walkShellIndices11,442);
 const walkHouse11=vao(buildings,5,walkShellIndices11);
 const histIndex=omitBuildings11(clean,toHide);
 const lightHouses=vao(buildings,5,mainIndex),lightOld=vao(buildings,5,histIndex);
 function release(ids){
  for(let k of ids){
   const o=parts.get(k);if(o){wg7?.drop(o.vao);G.deleteVertexArray(o.vao);o.buffers.forEach(b=>G.deleteBuffer(b));total-=o.n;parts.delete(k)}
  }
 }
 let all9=$('slivers').checked;const oldMaps=new Set(officeIDs);
 function panelStatus(){
   $('stream').textContent=!$('detail').checked?'简模':span>540?'全景':!latest.length?'地表':queue.length+busy.size?'载入细节…':'街区详模';
 }
 function nextBatch(){
   while(queue.length&&busy.size<networkSlots11){
    const k=queue.shift();if(parts.has(k)||busy.has(k)||bad.has(k))continue;
    const s=document.createElement('script');busy.add(k);
    s.onload=()=>s.remove();s.onerror=()=>{bad.add(k);busy.delete(k);s.remove();nextBatch();msg('个别分区读取失败，请检查本地 map/parts 文件夹。')};
    s.src=(String(k).startsWith('w')?'data/v5/parts/':'data/v4/parts/')+k+'.js';document.head.append(s);
   }panelStatus();
 }
 // Only trim the plane replaced by a surveyed detail mesh. The original tile files,
 // return walls, roof and masonry behind a new storefront remain available.
 const frontPlanes11=new Map();
 for(const [k,x,y,r,w,z,d]of DISTRICT11.facades){
  const id=ids.get(k)+1;
  if(!frontPlanes11.has(id))frontPlanes11.set(id,[]);
  frontPlanes11.get(id).push([x,y,Math.cos(r),Math.sin(r),.5*w+.183,z+.102,Math.max(d+1.31,1.85)])
 }
 function trimFace11(a,v){
  let t=0;
  for(let i=0;i<a.length;i+=3){
   const k=5*a[i],wall=frontPlanes11.get(v[k+3]);
   if(walking&&rebuilt11.has(v[k+3]))continue;
   if(wall){
    const j=a[i+1]*5,l=a[i+2]*5,x=(v[k]+v[j]+v[l])/3,y=(v[k+1]+v[j+1]+v[l+1])/3,z=(v[k+2]+v[j+2]+v[l+2])/3;
    let hide=false;
    for(const [u,v0,c,s,w,H,limit] of wall){
     const dx=x-u,dy=y-v0,t=dy*c-dx*s;
     if(z<H&&t>-.024&&t<limit&&Math.abs(dx*c+dy*s)<w){hide=true;break}
    }
    if(hide)continue;
   }
   a[t++]=a[i];a[t++]=a[i+1];a[t++]=a[i+2];
  }
  return a.subarray(0,t)
 }
 window.addParts=async(k,c,f)=>{
   try{
    const [xy,ix]=await Promise.all([unpack(c,Int16Array),unpack(f,Uint32Array)]);
    let [,x,y,z,scale]=catalogue.get(k),v=new Float32Array(xy.length),n=xy.length/5;
    for(let i=0,j=0;i<n;i++){
     let id=xy[n*3+i];
     v[j++]=xy[i]*scale+x;v[j++]=xy[i+n]*scale+y;v[j++]=(historic&&oldMaps.has(id)||!all9&&toHide.has(id))?-8000:xy[i+n*2]*scale+z;v[j++]=id;v[j++]=xy[n*4+i];
    }
    const active=trimFace11(ix,v);
    const buffers=[];bufferCapture=buffers;
    parts.set(k,{vao:vao(v,5,active),n:active.length,bounds:radius11(v),buffers});total+=active.length;bufferCapture=null;
   }catch(e){bad.add(k);console.error(e)}
   busy.delete(k);nextBatch();redraw(true);
 };
 let viewReach11=204;
 function updateReach11(){
  viewReach11=(fly8.has(spot6)||rig11.drone||cz-ground(cx,cy)>14)?
   (ultra11?468:[165,251,367][quality7]):(ultra11?267:[96,147,204][quality7])
 }
 function visible(x,y,r){if(walking)return (x-cx)**2+(y-cy)**2<(viewReach11+r)**2;
   const dx=x-cx,dy=y-cy,a=Math.cos(heading),b=Math.sin(heading);
   const hx=span*.5*Math.max(1,canvas.width/canvas.height);
   const hy=span*.5*Math.max(1,canvas.height/canvas.width);
   return Math.abs(dx*b-dy*a)<hx+r+32&&Math.abs((dx*a+dy*b)*Math.sin(elev))<hy+r+48;
 }
 let nearGame11=walking,refreshOrigin11=null;
 function refresh(){
   // Streaming selection in street mode is radial, independent of yaw or pitch.
   const mode=[viewReach11,span<=540,fused,rail8(),isOld(),$('slivers').checked,$('detail').checked,$('showB').checked,quality7,ultra11].join('/');
   if(walking&&refreshOrigin11&&refreshOrigin11[2]===mode&&
     (cx-refreshOrigin11[0])**2+(cy-refreshOrigin11[1])**2<1.44)return;
   refreshOrigin11=walking?[cx,cy,mode]:null;
   refreshTile11();
   if(nearGame11!==walking){nearGame11=walking;release([...parts.keys()])}
   if(historic!==isOld()||all9!==$('slivers').checked){historic=isOld();all9=$('slivers').checked;release([...parts.keys()])}
   latest=!rail8()&&$('detail').checked&&$('showB').checked&&span<=540?SURF.tiles.filter(t=>visible(t[1],t[2],t[5]*1.42)).sort((a,b)=>Math.hypot(a[1]-cx,a[2]-cy)-Math.hypot(b[1]-cx,b[2]-cy)).map(t=>t[0]):[];
   if(total>[3500000,6400000,9600000][quality7])release([...parts.keys()].filter(k=>!latest.includes(k)));
   queue=latest.filter(k=>!parts.has(k)&&!busy.has(k)&&!bad.has(k));nextBatch();
 }

// Runtime detail mesh residency. File URLs use the same script transport as the
// original map. Building footprints, solid obstacles and ground heights exist
// independently of these short-lived display buffers.
// HTTP/2 supports multiplexing. Keep a smaller decode queue on low-memory devices.
const networkSlots11=location.protocol==='https:'&&(navigator.deviceMemory||8)>=8?8:4;
const cityPool11=new Map(),cityBusy11=new Map(),cityBad11=new Set();
let cityWork11=[],cityTick11=0,cityBytes11=0,cityPeak11=0,cityNeeded11=new Map();
const cityKey11=DISTRICT11.chunks;
function releaseTile11(k,o){
 wg7?.drop(o.vao);
 G.deleteVertexArray(o.vao);
 for(const v of o.buffers)G.deleteBuffer(v);
 cityBytes11-=o.bytes;cityPool11.delete(k)
}
function keepBudget11(){
 const high=(ultra11?54:[13,23,35][quality7])*1048576;
 if(cityBytes11<high)return;
 const cold=Array.from(cityPool11).filter(([k])=>!cityNeeded11.has(k)).sort((a,b)=>a[1].last-b[1].last);
 for(const [k,o] of cold){
  if(cityBytes11<high*.824)break;
  releaseTile11(k,o)
 }
}
function cityFailed11(name,reason){
 cityBusy11.delete(name);cityBad11.add(name);
 msg('街区文件未能读入，请保留 assets/blocks 目录。');
 console.error('街区载入',name,reason);
 cityPump11();redraw(true)
}
function cityPump11(){
 while(cityWork11.length&&cityBusy11.size<networkSlots11){
  const name=cityWork11.shift();
  if(cityPool11.has(name)||cityBusy11.has(name)||cityBad11.has(name))continue;
  const script=document.createElement('script');
  cityBusy11.set(name,script);
  script.onload=()=>script.remove();
  script.onerror=e=>{script.remove();cityFailed11(name,e)};
  script.src='assets/blocks/'+name+'.js';
  document.head.append(script)
 }
}
window.cityTile11=async function(name,pv,pi,small){
 if(!cityBusy11.has(name))return;
 try{
  const [a,ix]=await Promise.all([unpack(pv,Float32Array),unpack(pi,small?Uint16Array:Uint32Array)]);
  const n=a.length/4,v=new Float32Array(a.length);
  for(let i=0;i<n;i++){
   v[4*i]=a[i];v[4*i+1]=a[i+n];v[4*i+2]=a[i+2*n];v[4*i+3]=a[i+3*n]
  }
  const buffers=[];bufferCapture=buffers;
  let va;
  try{va=vao(v,4,ix)}finally{bufferCapture=null}
  cityPool11.set(name,{vao:va,buffers,bytes:v.byteLength+ix.byteLength,last:cityTick11,small});
  cityBytes11+=v.byteLength+ix.byteLength;cityPeak11=Math.max(cityPeak11,cityBytes11);
  cityBusy11.delete(name);keepBudget11();cityPump11();redraw(true)
 }catch(e){cityFailed11(name,e)}
};
function refreshTile11(){
 ++cityTick11;
 const needs=new Map();
 if(!rail8()&&$('showB').checked)for(let [x,y,r,off,n,far,mode,j]of streetTiles11){
  if(mode===2&&fused||mode===3&&!fused||mode===1&&!walking)continue;
  // A small lead margin covers bicycle movement and both directions of a switchback.
  if(!streetVisible11(x,y,r+(walking?16:3),far))continue;
  const name=cityKey11[j],priority=Math.hypot(x-cx,y-cy)-Math.min(55,r)-Math.min(27,far*.05);
  if(!needs.has(name)||priority<needs.get(name))needs.set(name,priority)
 }
 cityNeeded11=needs;
 const wanted=[];
 for(const [k,priority]of needs){
   const o=cityPool11.get(k);
   if(o)o.last=cityTick11;
   else if(!cityBusy11.has(k)&&!cityBad11.has(k))wanted.push([k,priority])
 }
 cityWork11=wanted.sort((a,b)=>a[1]-b[1]).map(o=>o[0]);
 keepBudget11();cityPump11()
}
window.residency11=()=>({tiles:cityKey11.length,wanted:cityNeeded11.size,resident:cityPool11.size,bytes:cityBytes11,peak:cityPeak11,failed:[...cityBad11]});

// This module is inside init(). Visibility lists are shared by WebGL and WebGPU.
// The high-detail branch scaffold and the height-normalized leaf clumps are indexed once.
const specimen11=forest11.map(([a,i])=>[vao(a,4,i),i.length]);
// A reduced sample of the original leaf scaffold, plus an actual tapered trunk.
{
 const p=[],t=[];
 function stem(x,y,z,u,v,h,r){
  let a=p.length/4;
  for(let f=0;f<2;f++)for(let j=0;j<4;j++){
   const angle=j*Math.PI/2,w=f?r*.43:r;
   p.push((f?u:x)+Math.cos(angle)*w,(f?v:y)+Math.sin(angle)*w,f?h:z,-1)
  }
  for(let i=0;i<4;i++){let j=(i+1)%4;t.push(a+i,a+j,a+j+4,a+i,a+j+4,a+i+4)}
 }
 stem(0,0,-.06,.045,.021,.631,.037);
 stem(.024,.012,.26,-.12,-.069,.61,.023);
 const [leaf]=forest11[0],count=leaf.length/4;
 // The last 299 sets of four vertices in LOD0 are photoscan-derived clusters.
 for(let j=0;j<299;j+=5){
   let base=count-299*4+j*4,a=p.length/4,mean=[0,0,0];
   for(let k=0;k<4;k++)for(let c=0;c<3;c++)mean[c]+=leaf[4*(base+k)+c]*.25;
   for(let k=0;k<4;k++){
    for(let c=0;c<3;c++)p.push(mean[c]+(leaf[4*(base+k)+c]-mean[c])*1.816);
    p.push(leaf[4*(base+k)+3])
   }
   t.push(a,a+1,a+2,a+1,a+3,a+2)
 }
 specimen11.push([vao(new Float32Array(p),4,new Uint32Array(t)),t.length])
}
// A separate low-cost volumetric shrub. Without this level, a planted slope went
// completely bare when the near periwinkle and shrub meshes were culled.
{
 const p=[],idx=[];
 for(let j=0;j<4;j++){
  const phi=j*2.04,u=j===0?0:.353*Math.cos(phi),v=j===0?0:.296*Math.sin(phi);
  const h=j===0?.972:.631+.17*Math.sin(j*3.77),radius=j===0?.429:.308;
  const base=p.length/4;p.push(u,v,h,.861-j*.057);
  for(let t=0;t<5;t++){
   const a=phi+t*1.25664;
   p.push(u+Math.cos(a)*radius,v+Math.sin(a)*radius,.24+h*.168+.116*Math.sin(a*3.),.369+.262*Math.sin(a*4.12));
  }
  p.push(u,v,-.067,.12);
  for(let t=0;t<5;t++){
   let a=base+1+t,b=base+1+(t+1)%5;
   idx.push(base,a,b,b,a,base+6)
  }
 }
 specimen11.push([vao(new Float32Array(p),4,new Uint32Array(idx)),idx.length])
}
// A hand-built trunk has several measured tips. Only attach the scanned
// foliage to them. A second trunk underneath each tip would hang in the air.
for(const j of [0,1,2]){
 const [p,id]=forest11[j],over=[];
 for(let i=0;i<id.length;i+=3){
  if(p[4*id[i]+3]>=0&&p[4*id[i+1]+3]>=0&&p[4*id[i+2]+3]>=0)over.push(id[i],id[i+1],id[i+2])
 }
 specimen11.push([vao(p,4,new Uint32Array(over)),over.length])
}
const floraCapacity11=51100;
const streamTrees11=new Float32Array(floraCapacity11*4),plantGroups11=Array.from({length:13},()=>[]);
const treeGL11=G.createBuffer();
G.bindBuffer(G.ARRAY_BUFFER,treeGL11);G.bufferData(G.ARRAY_BUFFER,streamTrees11.byteLength,G.DYNAMIC_DRAW);
for(const [v] of specimen11){G.bindVertexArray(v);G.enableVertexAttribArray(2);G.vertexAttribDivisor(2,1)}
G.bindVertexArray(null);
let floraState11=[],floraEdition11=0,drawnGL11=-1;
const beds11=[],plantRanges11=[];
function plantBed11(x,y,h=1){
 if(Math.abs(x+635.64)<40.1&&Math.abs(y+364.962)<19.5)return;
 if(Math.abs(x-153)<89&&Math.abs(y+1106)<43.5)return;
 if(!blocked7(x,y,.083)&&!surface7(x,y)[1])beds11.push([x,y,surface7(x,y)[0]-.017,h]);
}
function landscaping11(){
 let a=270208,rand=()=>((a=(Math.imul(1664525,a)+1013904223)>>>0)/4294967296);
 function bed(x,y,dx,dy,n,width,lo,hi){
  for(let i=0;i<n;i++){
   let w=rand()-.5,t=(i+rand())/n;
   plantBed11(x+t*dx+width*w,y+dy*t+width*(rand()-.5),lo+(hi-lo)*rand())
  }
 }
 // Grade-school forecourt, hospital sign, apartment verges, and the tree pits off the avenue.
 bed(-587,-333,11,.21,19,.43,.32,.87);
 bed(-586,-397,8,.41,21,.82,.42,1.16);
 bed(-265,-604,17.2,-.07,41,.76,.36,.95);
 bed(-246,-591,-3,.028,15,.66,.12,.47);
 bed(147,-420,.13,19,38,.73,.18,.77);
 bed(158,-436,.4,12,42,1.4,.21,.83);
 bed(-200,-309,16,.39,33,1.2,.23,.88);
 bed(-577,-614,18,.92,29,1.4,.21,.84);
 bed(-126,-717,7,.14,22,1.1,.14,.77);
 bed(132,-1038,.17,13,34,.66,.28,.65);
 bed(-377,-483,-21,-1.41,57,.72,.19,.66);
 for(let j=0;j<railPlant8;j++){
  const i=j*4,x=plants[i],y=plants[i+1],h=plants[i+3];
  if(h<2.4||h>14.7||Math.abs(x+160)>740||Math.abs(y+650)>540)continue;
  if(Math.abs(y-center7(x))<4.61&&Math.abs(x+336)<88)continue;
  const n=Math.floor(3+rand()*6);
  for(let k=0;k<n;k++){
    const ph=rand()*6.283,r=.226+.29*rand();
    plantBed11(x+r*Math.cos(ph),y+r*Math.sin(ph),.082+.23*rand())
  }
 }
}
landscaping11();
const treeCells11=new Map();
function assign11(x,y,z,h,tip=false){
 if(h<.066)return;
 // One V7 shrub intersects the front stair on the north return.
 if(x> -307.3&&x< -306.94&&y> -497.54&&y< -497.1&&h<1.05)return;
 const a=Math.floor(x/48),b=Math.floor(y/48),key=4096*a+b;
 let cell=treeCells11.get(key);
 if(!cell){cell=[48*a+24,48*b+24,[]];treeCells11.set(key,cell)}
 cell[2].push(x,y,z,tip?-h:h)
}
for(let j=0;j<railPlant8;j++){const k=j*4;assign11(plants[k],plants[k+1],plants[k+2],plants[k+3])}
for(let t of beds11)assign11(...t);
for(let [x,y,z,h] of DISTRICT11.plants)if(!onTrack(x,y,h>2.16?3.4:1.32))assign11(x,y,z,h,h>=2.2&&z-ground(x,y)>3.289);
{
 const a=HABITAT11.seeds;
 for(let i=0;i<a.length;i+=4){
  const x=a[i]*.1,y=a[i+1]*.1,h=a[i+3]/80;
  if(DISTRICT11.packages?.includes('square')&&((x>-39.6&&x< -16.87&&y>-636&&y< -505)||(x>-155.331&&x< -51&&y>-652&&y< -514)))continue;
  if(Math.abs(x)<690&&Math.abs(y+500)<668&&blocked7(x,y,.37))continue;
  assign11(x,y,a[i+2]/150,h);
  const key=key7(x,y);
  if(!wild11.has(key))wild11.set(key,[]);
  wild11.get(key).push(x,y,Math.min(.276,h*.0203))
 }
 for(let [k,t]of wild11)wild11.set(k,new Float32Array(t))
}
const railCell11=plants.subarray(railPlant8*4);
const smooth11tree=(a,b,d)=>Math.max(0,Math.min(1,(d-a)/Math.max(1,b-a)));
let foliageFloats11=0;
const order11=[8,0,1,2,9,9,6,7,8,9,10,10,11],caps11=[2080,379,139,33,316,418,748,536,33400,10800,456,98,38];
function forestList11(){
 const rail=rail8(),zoom=rig11.zoom,aspect=canvas.width/canvas.height;
 if(floraState11.length&&rail===floraState11[0]&&quality7===floraState11[1]&&
   Math.hypot(cx-floraState11[2],cy-floraState11[3],cz-floraState11[4])<.51&&
   Math.abs(heading-floraState11[5])<.051&&Math.abs(elev-floraState11[6])<.052&&spot6===floraState11[7]&&fused===floraState11[8]&&zoom===floraState11[9]&&aspect===floraState11[10]&&ultra11===floraState11[11])return;
 floraState11=[rail,quality7,cx,cy,cz,heading,elev,spot6,fused,zoom,aspect,ultra11];floraEdition11++;
 for(const a of plantGroups11)a.length=0;
 const aerial=fly8.has(spot6)||rig11.drone||!free7()&&cz-ground(cx,cy)>12;
 const radius=aerial?(ultra11?1281:[518,766,1084][quality7]):(ultra11?793:[258,392,579][quality7]);
 const f=Math.cos(heading),g=Math.sin(heading),p=Math.cos(elev),q=Math.sin(elev);
 const qScale=[.51,.79,1.06][quality7];
 // Use the screen diagonal plus a margin for wind and cached camera movement.
 // Preserve wide views in mirrors, during rail travel and in the driving camera.
 const lens=zoom*(spot6?SIX.poses[spot6][5]/18:1.58);
 const cone=(rail||drive11.active||ride10.motor||ultra11) ? .414 :
  Math.max(.414,Math.cos(Math.atan(Math.hypot(1,aspect)/Math.max(1.12,lens*aspect))+.127));
 function scan(a,exclusive=false){
  for(let i=0;i<a.length;i+=4){
   const x=a[i],y=a[i+1],z=a[i+2],h=Math.abs(a[i+3]),X=x-cx,Y=y-cy,Z=z+.55*h-cz;
   if(h<.06||!exclusive&&fused&&Math.abs(x+97)<29&&y< -491&&y> -583)continue;
   const d=Math.sqrt(X*X+Y*Y+Z*Z),dp=(X*f+Y*g)*p-Z*q;
   if(d>radius+h)continue;
   const shadowOnly=dp<cone*d-h-4.4;
   if(shadowOnly&&d>Math.min(radius,Math.max(54,Math.abs(cz)*1.85)))continue;
   const scale=h*qScale/(.48+d),bias=Math.abs(Math.sin(7.18*x+.413*y));
   let m=h<2.2?(h<.38?(bias<.46?6:7):(bias<.41?4:5)):0;
   if(m===0){
    if(!shadowOnly&&scale>.335&&quality7===2)m=3;
    else if(scale>.141&&!shadowOnly&&quality7)m=2;
    else if(scale>.062||scale>.131&&shadowOnly)m=1;
    if(shadowOnly)m=Math.min(1,m)
   }else if(scale<(h<.38?.012:.0181)||shadowOnly&&d>16.){
    if(h<.328||scale<.00314||d>403||shadowOnly&&d>44)continue;
    m=9
   }
   if(m===0&&((d>144&&scale<.056)||d>211))m=8;
   if(m===8){
    if(d>372&&bias>.989-.407*smooth11tree(372,radius,d))continue;
   }
   if(a[i+3]<0){
    if(d>301&&bias>.66)continue;
    m=shadowOnly?10:scale>.213&&quality7>0?12:scale>.072?11:10
   }
   const order=order11,caps=caps11;
   while(plantGroups11[m].length>=caps[m]*4&&m!==order[m])m=order[m];
   if(plantGroups11[m].length>=caps[m]*4)continue;
   plantGroups11[m].push(x,y,z,h)
  }
 }
 if(rail){scan(railCell11)}else{
  if(Math.abs(cx+97)<radius+50&&Math.abs(cy+533)<radius+70)scan(DISTRICT11.epochs[+fused].garden,true);
  const off=Math.ceil((radius+38)/48),xx=Math.floor(cx/48),yy=Math.floor(cy/48);
  const nearby=[];
  for(let x=xx-off;x<=xx+off;x++)for(let y=yy-off;y<=yy+off;y++){
   let cell=treeCells11.get(x*4096+y);if(!cell)continue;
   const d=(cell[0]-cx)**2+(cell[1]-cy)**2;
   if(d<(radius+52)**2)nearby.push([d,cell[2]])
  }
  nearby.sort((a,b)=>a[0]-b[0]);for(const [,plants]of nearby)scan(plants)
 }
 let count=0;plantRanges11.length=0;
 for(let j=0;j<plantGroups11.length;j++){
  const batch=plantGroups11[j];if(!batch.length)continue;
  if(count+batch.length/4>floraCapacity11)continue;
  streamTrees11.set(batch,count*4);plantRanges11.push([j,count,batch.length/4]);count+=batch.length/4
 }
 foliageFloats11=count*4;
 window.forestStats11=plantGroups11.map(a=>a.length/4);
}
// In shadow maps the leaf tip detail is subpixel. The colour pass still
// chooses the original near-camera meshes. All variants share a trunk pivot.
function canopyMesh11(j,shadow){
 if(!shadow||ultra11)return shadow&&j===3?2:j;
 return j===3?2:j===2?1:j===1?0:j===12?11:j===11?10:j
}
function renderGrovesGL11(pass){
 forestList11();
 G.uniform1i(loc.part,5);G.bindBuffer(G.ARRAY_BUFFER,treeGL11);
 if(drawnGL11!==floraEdition11){if(foliageFloats11)G.bufferSubData(G.ARRAY_BUFFER,0,streamTrees11,0,foliageFloats11);drawnGL11=floraEdition11}
 for(const [j,base,count]of plantRanges11){
  if(pass&&j>=6&&j<=8)continue;
  const [vao,n]=specimen11[canopyMesh11(j,pass)];
  G.bindVertexArray(vao);G.vertexAttribPointer(2,4,G.FLOAT,false,16,base*16);
  G.drawElementsInstanced(G.TRIANGLES,n,G.UNSIGNED_INT,0,count)
 }
}

// Rigid-body placement. Recover the original parking center and front from the two
// headlamps, independently of the earlier range's (sometimes off-centre) bound.
const trafficMesh11=[];
for(const [j,[a,i]]of vehicles11.entries()){
 const alias=FLEET11.units[j]?.alias;
 trafficMesh11.push(alias!=null?trafficMesh11[alias]:[vao(a,8,i),i.length])
}
const wheelInfo11=FLEET11.units, vehicleCap11=1696;
const units11=new Float32Array(vehicleCap11*16),trafficDraw11=[];
const queue11=vehicles11.map(()=>[]);
const stallPaint11=new Map([[28,7],[30,0],[31,2],[32,1],[33,3]]);
const streetIndex11=[];
let carCount11=0;
function wheelPose11(x,y,angle,body){
 const a=Math.cos(angle),b=Math.sin(angle),item=wheelInfo11[body*3];
 const w=item.track,f=item.axle,bias=item.bias;
 function height11(dx,dy){return surface7(x+a*(dx+bias)-b*dy,y+b*(dx+bias)+a*dy)[0]}
 let fl=height11(f,w),fr=height11(f,-w),rl=height11(-f,w),rr=height11(-f,-w);
 const dx=clamp((fl+fr-rl-rr)/(4*f),-.215,.215),dy=clamp((fl+rl-fr-rr)/(4*w),-.19,.19);
 const z=(fl+fr+rl+rr)*.25-dx*bias;
 return [z,dx,dy]
}
for(const item of SIX.ranges){
 const [x,y,r,o,n]=item;
 if(n!==7704&&n!==7734){streetIndex11.push(item);continue}
 let mx=1e9,my=1e9,Mx=-1e9,My=-1e9,ax=0,ay=0,nx=0,paint=0;
 for(let j=o+n-7704;j<o+n;j++){
  const i=f6[j]*4,u=v6[i],v=v6[i+1],key=v6[i+3];
  mx=Math.min(mx,u);my=Math.min(my,v);Mx=Math.max(Mx,u);My=Math.max(My,v);
  if(key===15){ax+=u;ay+=v;nx++}
  if(stallPaint11.has(key))paint=stallPaint11.get(key)
 }
 if(!nx||Math.max(Mx-mx,My-my)>5.3){streetIndex11.push(item);continue}
 if(n===7734)streetIndex11.push([x,y,r,o,30]);
 const X=(mx+Mx)/2,Y=(my+My)/2,angle=Math.atan2(ay/nx-Y,ax/nx-X),i=parked11.length;
 const body=[0,1,4,2,5,1,0,3,1,6,0,2,4,5,1,2,0][i%17];
 const tone=[0,1,2,0,1,7,4,0,3,0,2,1,0,1,6,2,0,3,0][i%19];
 const pose=wheelPose11(X,Y,angle,body);
 parked11.push({x:X,y:Y,pose,angle,body,color:i%4?tone:paint});
}
for(let [x,y,angle,body,color]of DISTRICT11.parking){
 if(body===0)body=[4,5,0,0,6,0,5][parked11.length%7];
 const pose=wheelPose11(x,y,angle,body);
 parked11.push({x,y,pose,angle,body,color})
}
SIX.ranges=streetIndex11;
const itemGL11=G.createBuffer();
G.bindBuffer(G.ARRAY_BUFFER,itemGL11);G.bufferData(G.ARRAY_BUFFER,units11.byteLength,G.DYNAMIC_DRAW);
for(const [v] of trafficMesh11){
 G.bindVertexArray(v);
 const def=sources7.get(v);G.bindBuffer(G.ARRAY_BUFFER,def.gl);
 G.enableVertexAttribArray(3);G.vertexAttribPointer(3,3,G.FLOAT,false,32,20);
 for(let j=4;j<8;j++){G.enableVertexAttribArray(j);G.vertexAttribDivisor(j,1)}
}
G.bindVertexArray(null);
// Cars cast shadows beyond the view cone. Keep one transform, and let
// paint and glass share one contiguous interval per camera. Order by
// front only / both cameras / rear only / outside. No per-view GPU copy.
const trafficRear15=[],trafficCast15=[],masks15=new Uint8Array(vehicleCap11);
function carCone15(x,y,z,angle,tilt,aspect,lens){
 const a=Math.cos(angle),b=Math.sin(angle),c=Math.cos(tilt),s=Math.sin(tilt);
 const tx=aspect/lens+.024,ty=1/lens+.024;
 // 3.66 m exceeds the fitted cargo van's half-diagonal, including mirrors.
 const ex=3.66*Math.hypot(1,tx),ey=3.66*Math.hypot(1,ty);
 return (X,Y,Z)=>{
  const u=X-x,v=Y-y,h=Z+1.11-z,near=u*a+v*b,f=near*c-h*s;
  return f>=-3.66&&Math.abs(u*b-v*a)<tx*f+ex&&Math.abs(near*s+h*c)<ty*f+ey
 }
}
function batchCars15(i,list,count,main,back){
 let front=0,both=0,rear=0;
 for(let j=0;j<count;j++){
  const k=16*j,x=list[k],y=list[k+1],z=list[k+2];
  const eye=!main||main(x,y,z),rev=back&&back(x,y,z);
  if(eye&&rev){masks15[j]=1;both++}
  else if(eye){masks15[j]=0;front++}
  else if(rev){masks15[j]=2;rear++}
  else masks15[j]=3
 }
 const b=carCount11,base=[b,b+front,b+front+both,b+front+both+rear];
 for(let j=0;j<count;j++){
  const t=16*base[masks15[j]]++;
  for(let k=0;k<16;k++)units11[t+k]=list[16*j+k]
 }
 trafficCast15.push([i,b,count]);
 if(front+both)trafficDraw11.push([i,b,front+both]);
 if(rear+both)trafficRear15.push([i,b+front,both+rear]);
 carCount11+=count
}
let fleetUploaded11=false;
function fleetBuild11(){
 fleetUploaded11=false;poseCount15=0;shadeDoves15.length=0;
 trafficDraw11.length=trafficRear15.length=trafficCast15.length=0;carCount11=0;
 for(const a of queue11)a.length=0;
 if(rail8()||!$('showB').checked||span>810)return;
 function add(o,move=false){
  const d=Math.hypot(o.x-cx,o.y-cy);
  if(walking&&d>[99,154,208][quality7]||!walking&&!visible(o.x,o.y,5))return;
  let body=o.body??[0,1,2,3,0][o.i%5];
  const angle=o.angle??(o.dir===1?.05993:PI+.05993);
  const info=wheelInfo11[3*body],color=o.color??[1,0,2,3,0,6,4][o.i%7];
  const [z,gx,gy]=o.pose||wheelPose11(o.x,o.y,angle,body);
  const dist=walking?Math.hypot(d,cz-z):span*.62;
  const lod=dist<[14,24,36][quality7]?0:1;
  const list=queue11[3*body+lod],lit=move?1+(o.v<.44||o.brake?2:0):0;
  const seed=move?(o.i??21):Math.abs(Math.floor(o.x*13+o.y*37));
  list.push(o.x,o.y,z-.003,angle,gx,gy,color,lit,
   (o.dist||0)/info.wheel,info.axle,info.wheel,info.track,o.turn||0,info.bias,seed%24,0);

 }
 for(const x of parked11)add(x);
 if(live7)for(const x of traffic7)add(x,true);
 if(drive11.active&&drive11.visible)add(drive11,true);
 skeleton11();birds15();
 const aspect=canvas.width/Math.max(1,canvas.height);
 const lens=rig11.zoom*((drive11.active||ride10.motor)&&!rig11.third?.815:spot6?SIX.poses[spot6][5]/18:1.58);
 const main=walking?carCone15(cx,cy,cz,heading,elev,aspect,Math.max(1.12,lens*aspect)):null;
 const r=rig11.frame;
 let back=null;
 if(r&&(drive11.active&&!drive11.visible||ride10.motor&&!rig11.third)){
  const m=ride10.motor,t=m?1.09:1.86;
  back=carCone15(r.x-Math.cos(r.face)*t,r.y-Math.sin(r.face)*t,r.foot+(m?1.261:1.367)-r.slope*t,r.face+PI,m?.051:.065,608/192,m?2.12:2.525);
 }
 for(let i=0;i<queue11.length;i++){
  let batch=queue11[i];if(!batch.length||glassMeshes15.has(i))continue;
  const count=Math.min(vehicleCap11-carCount11,batch.length/16);
  if(count<=0)break;
  if(i<wheelInfo11.length){batchCars15(i,batch,count,main,back);continue}
  units11.set(count===batch.length/16?batch:batch.slice(0,count*16),carCount11*16);
  const draw=[i,carCount11,count];
  trafficDraw11.push(draw);if(back)trafficRear15.push(draw);
  if(!clearUnits11.has(i))trafficCast15.push(draw);
  carCount11+=count
 }
 for(const draws of [trafficDraw11,trafficRear15]){
  const end=draws.length;
  for(let k=0;k<end;k++){
   const [i,b,n]=draws[k];
   if(i>=wheelInfo11.length)break;
   draws.push([windowIndex15[i],b,n])
  }
 }
}
function fleetGL11(clearcoat=false,shadow15=false){
 if(!carCount11)return;
 G.bindBuffer(G.ARRAY_BUFFER,itemGL11);
 if(!fleetUploaded11){uploadWalk15();G.bufferSubData(G.ARRAY_BUFFER,0,units11,0,carCount11*16);fleetUploaded11=true}
 G.uniform1i(loc.part,15);
 for(const [i,offset,n] of shadow15?trafficCast15:trafficDraw11){
  if(clearUnits11.has(i)!==clearcoat)continue;
  const [mesh,count]=trafficMesh11[i];
  G.bindVertexArray(mesh);
  for(let j=0;j<4;j++)G.vertexAttribPointer(4+j,4,G.FLOAT,false,64,offset*64+j*16);
  G.drawElementsInstanced(G.TRIANGLES,count,G.UNSIGNED_INT,0,n);
 }
}

// One palette per pedestrian. Bone rows are three affine vec4s in the native
// Manhattan bind frame. They are shared by forward, shadow and rear-view passes.
const crowdLimit15=256,poseRows15=new Float32Array(crowdLimit15*256);
let poseCount15=0;
const jointsGL15=G.createTexture();
G.activeTexture(G.TEXTURE11);
G.bindTexture(G.TEXTURE_2D,jointsGL15);
G.texStorage2D(G.TEXTURE_2D,1,G.RGBA32F,64,crowdLimit15);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.NEAREST);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.NEAREST);
G.uniform1i(G.getUniformLocation(P,'joints15'),11);
G.activeTexture(G.TEXTURE12);
G.bindTexture(G.TEXTURE_2D,G.createTexture());
G.texImage2D(G.TEXTURE_2D,0,G.RGBA8,G.RGBA,G.UNSIGNED_BYTE,MHStreet15.image);
G.generateMipmap(G.TEXTURE_2D);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR);
G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MAG_FILTER,G.LINEAR);
G.uniform1i(G.getUniformLocation(P,'faces15'),12);
G.activeTexture(G.TEXTURE0);
function uploadWalk15(){
 if(!poseCount15)return;
 G.activeTexture(G.TEXTURE11);
 G.bindTexture(G.TEXTURE_2D,jointsGL15);
 G.texSubImage2D(G.TEXTURE_2D,0,0,0,64,poseCount15,G.RGBA,G.FLOAT,poseRows15,0);
 G.activeTexture(G.TEXTURE0)
}
const types15=[2,1,0,5,8,3,4,2,5,4,1,0,3,8,2,1,0,5,4,3,8,1,2,0];
function jointRow15(type,style,phase,idle,weight,seat,wet){
 const m=MHStreet15.motion[type],row=poseCount15++,base=row*256;
 const [a,n]=m.start[seat?'sit':wet?'wet':'walk'];
 const [b,d]=m.start[wet?'wait':'idle'];
 const t=(seat?idle*.129:phase/(PI*2)),at=(t-Math.floor(t))*n;
 const u=(.144*idle+style*.139),bt=(u-Math.floor(u))*d;
 const i=(a+Math.floor(at))*208,j=(a+(Math.floor(at)+1)%n)*208;
 const k=(b+Math.floor(bt))*208,l=(b+(Math.floor(bt)+1)%d)*208;
 const f=at%1,g=bt%1,h=seat?1:clamp(weight,0,1);
 const P=m.poses,out=poseRows15;
 for(let r=0;r<204;r++){
  const walk=P[i+r]+(P[j+r]-P[i+r])*f;
  const still=P[k+r]+(P[l+r]-P[k+r])*g;
  out[base+r]=(still+(walk-still)*h)*.0001
 }
 // Hide hand luggage only when the other hand is holding a rain canopy.
 // The wrap coat and skirt use the same slot for a moving lap panel.
 if(wet&&(type===1||type===4||type===8)){
  const c=base+(type===4?9:16)*12;
  out.fill(0,c,c+12);out[c+7]=.96;
 }
 const variant=(Math.imul(style+31,2654435761)>>>8)%12;
 const dye=variant*36;
 for(let j=0;j<12;j++){
  const u=base+204+4*j;
  for(let v=0;v<3;v++)out[u+v]=m.colors[dye+3*j+v]*.001
 }
 for(let j=0;j<3;j++){
  const q=204+(j+2)%3;
  out[base+252+j]=((P[i+q]+(P[208*(a+(Math.floor(at)+1)%n)+q]-P[i+q])*f)*h+(P[k+q]+(P[l+q]-P[k+q])*g)*(1-h))*.0001;
 }
 // The last swatch stores the neutral, per-portrait skin tone. Reconstruct
 // the umbrella anchor from the three sampled end controls before reusing it.
 return row
}
function walker15(ob,phase,walk,style,player){
 if(poseCount15>=crowdLimit15)return;
 const serial=player?27:Math.abs(ob.person15??style)|0;
 const type=player?2:ob.jog?6+(serial&1):ob.driver?4:types15[(serial+(ob.seat?4:0))%types15.length];
 const d=Math.hypot(cx-ob.x,cy-ob.y,cz-ob.z-1);
 const lod=d<[4.8,7.6,10.5][quality7]?0:d<[13,21,32][quality7]?1:2;
 const wet=!!(!ob.booth&&!ob.jog&&!ob.seat&&climate10.rain>.17&&serial%7!==0);
 const row=jointRow15(type,serial,phase,ob.idle,walk,ob.seat,wet);
 const a=ob.face,s=Math.sin(a),c=Math.cos(a),w=ob.scale*(player?1:.933+.0159*((serial*7)%10));
 const h=ob.scale*(type%2?.948:1.012);
 // Rig faces +Z and is Y-up. Build the axis permutation into each transform.
 const grade=ob.slope||0,alt=ob.z+(ob.seat?.015:0);
 if(ob.seat){
  // Feet meet the slope in front of the seat, independently of the level rails.
  for(const j of [5,12]){
   const b=row*256+12*j,lat=j===5?-.103:.103;
   const z=surface7(ob.x+.417*c-s*lat,ob.y+.417*s+c*lat)[0];
   const dy=clamp((z-alt)/h,-.137,.115);
   poseRows15[b+7]+=dy;poseRows15[b-5]+=.382*dy
  }
 }
 queue11[bodyMap11.get('mh15_'+type+'_'+lod)].push(ob.x,ob.y,alt,style,-s*w,c*w,0,0,-grade*c*h,-grade*s*h,h,0,c*h,s*h,grade*h,row+2);
 if(wet){
  const q=256*row+252,F=poseRows15[q]*h,L=poseRows15[q+1]*w,U=poseRows15[q+2]*h;
  queue11[bodyMap11.get('mh15_rain')].push(ob.x+c*F-s*L,ob.y+s*F+c*L,alt+U,1+serial%13,c*h,s*h,0,0,-s*h,c*h,0,0,0,0,h,1)
 }
 const neutral=MHStreet15.motion[type].neutral;
 for(let i=0;i<3;i++)poseRows15[256*row+252+i]=neutral[i]/255;
}

// Local paving only. Motion and lofted rock dove from Manhattan city/birds.js
// (Blendi, MIT). The flock has no persistent navigation blockers.
const flock15=[],shadeDoves15=[];
function populateDoves15(){
for(const [x,y,n] of [[-317.57,-493.62,3],[-355.08,-493.16,3],[-119.37,-492.41,2],
 [735.17,-899.21,4],[-122.37,-566.13,3],[-314.91,-591.09,2],[200.4,-900.15,2]]){
 for(let j=0;j<n;j++){
  const a=j*2.43+.57,u=x+.69*(j-(n-1)*.5),v=y+.28*Math.cos(a);
  if(!blocked7(u,v,.22))flock15.push({u,v,x:u,y:v,a,t:-9,step:j,phase:a+.031*x})
 }
}
}
function birds15(){
 if(!flock15.length)populateDoves15();
 if(!live7||!walking||climate10.rain>.35||itsSun11().Z<.049||rail8())return;
 const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
 const out=poseRows15;
 for(const f of flock15){
  if((f.u-cx)**2+(f.v-cy)**2>[9,16,22][quality7]**2||poseCount15>=crowdLimit15)continue;
  const t=sec7+f.phase,dt=clamp(sec7-f.t,0,.116);
  if(dt>0||f.t<0){
   f.t=sec7;
   const j=t*.171,k=Math.floor(j),a=k*1.69+f.phase+1.69*sm((j-k)*2.32);
   let x=f.u+.283*Math.sin(a),y=f.v+.246*Math.cos(a);
   const dodge=(X,Y,r)=>{
    const dx=f.x-X,dy=f.y-Y,d=Math.hypot(dx,dy);
    if(d>=r||d<.001)return;
    const shift=sm((r-d)/(r*.81))*(r<1?.31:1.107)/d;
    x+=dx*shift;y+=dy*shift
   };
   if(Math.abs(cz-surface7(f.x,f.y)[0])<3.1)dodge(cx,cy,ride10.bike?2.29:1.62);
   for(const o of people7)if(Math.abs(o.x-f.x)<1.5)dodge(o.x,o.y,1.18);
   for(const o of flock15)if(o!==f)dodge(o.x,o.y,.48);
   const dx=x-f.x,dy=y-f.y,d=Math.hypot(dx,dy),step=Math.min(d,d*dt*6.9,dt*1.77);
   const theta=Math.atan2(dy,dx)-f.a;
   f.walk=sm(d/.093);
   if(step>.0001){
    const X=f.x+dx*step/d,Y=f.y+dy*step/d;
    if(!blocked7(X,Y,.113)&&Math.abs(surface7(f.x,f.y)[0]-surface7(X,Y)[0])<.091){
     f.a+=Math.atan2(Math.sin(theta),Math.cos(theta))*Math.min(1,dt*13);
     f.x=X;f.y=Y;f.step+=step*36
    }else f.walk=0
   }
   f.nib=(sm(1-Math.abs(j-k-.647)/.075)+sm(1-Math.abs(j-k-.83)/.07))*(1-f.walk)
  }
  const row=poseCount15++,b=row*256,s=Math.sin(f.a),c=Math.cos(f.a),z=surface7(f.x,f.y)[0]+.002;
  const walk=f.walk||0,nib=f.nib||0,bob=Math.sin(f.step)*walk,lift=Math.cos(f.step);
  const h=.096+.007*Math.abs(lift)*walk,p=.5*nib,cp=Math.cos(p),sp=Math.sin(p);
  const u=.42*Math.sin(2.77*t)*(1-nib),v=nib*1.437-.12,C=Math.cos(u),S=Math.sin(u),A=Math.cos(v),B=Math.sin(v);
  const forward=.056+.01*bob;
  out.set([1,0,0,0,0,cp,-sp,h,0,sp,cp,0,
   C,S*B,S*A,0, sp*S,cp*A-sp*C*B,-cp*B-sp*C*A,h+.038*cp-forward*sp,
   -cp*S,sp*A+cp*C*B,-sp*B+cp*C*A,.038*sp+forward*cp],b);
  for(let j=0;j<2;j++){
   const t=j?1:-1,X=.017*t,Z=.042*t*bob;
   const H=surface7(f.x+Z*c-X*s,f.y+Z*s+X*c)[0]+.002-z;
   out.set([1,0,0,X,0,1,0,H+.027*walk*Math.max(0,t*lift),0,0,1,Z],b+24+j*12)
  }
  out.fill(1+.127*Math.sin(f.phase),b+204,b+207);
  queue11[bodyMap11.get('mh15_dove')].push(f.x,f.y,z,0,-s,c,0,0,0,0,1,0,c,s,0,row+2);
  shadeDoves15.push(f)
 }
}

// The sports rig already solves ball release, dives, steering and the pedal
// chain. Attach the fitted head at its live neck pivot without re-solving it.
function portrait15(name){
 const template=name==='mh15_keeper'?6:2;
 const row=poseCount15++,b=row*256,out=poseRows15;
 out.set([1,0,0,0, 0,1,0,0, 0,0,1,0],b);
 out.fill(1,b+204,b+252);out.set([.52,.514,.53],b+208);
 const neutral=MHStreet15.motion[template].neutral;
 for(let i=0;i<3;i++)out[b+252+i]=neutral[i]/255;
 return row+2
}

// Rigid segments share one normal-aware instancing pipeline with the car meshes.
// This is the local X-forward, Y-left, Z-up armature, never a screen-space sprite.
const bodyMap11=new Map(PEOPLE11.units.map((o,i)=>[o.id,i+wheelInfo11.length]));
const windowIndex15=wheelInfo11.map(o=>bodyMap11.get('mh15_glass'+o.body+'_'+Math.min(1,o.level)));
const glassMeshes15=new Set(windowIndex15);
for(let i=0;i<wheelInfo11.length;i++)if(wheelInfo11[i].alias==null)queue11[windowIndex15[i]]=queue11[i];
const X11=[1,0,0],Y11=[0,1,0],Z11=[0,0,1],I11=[X11,Y11,Z11];
const plus11=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const minus11=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const times11=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const dot11=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross11=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit11=a=>times11(a,1/(Math.hypot(...a)||1));
const yaw11=a=>[[Math.cos(a),Math.sin(a),0],[-Math.sin(a),Math.cos(a),0],Z11];
const pitch11=a=>[[Math.cos(a),0,-Math.sin(a)],Y11,[Math.sin(a),0,Math.cos(a)]];
const roll11=a=>[X11,[0,Math.cos(a),Math.sin(a)],[0,-Math.sin(a),Math.cos(a)]];
const rotate11=([u,v,w],[x,y,z])=>[u[0]*x+v[0]*y+w[0]*z,u[1]*x+v[1]*y+w[1]*z,u[2]*x+v[2]*y+w[2]*z];
const compose11=(a,b)=>b.map(p=>rotate11(a,p));
function joint11(a,b,l1,l2,pole){
 const d=minus11(b,a),n=unit11(d),len=clamp(Math.hypot(...d),Math.abs(l1-l2)+.003,l1+l2-.001);
 const u=(l1*l1+len*len-l2*l2)/(2*len);
 const v=Math.sqrt(Math.max(.0,l1*l1-u*u));
 const bend=unit11(minus11(pole,times11(n,dot11(pole,n))));
 return plus11(plus11(a,times11(n,u)),times11(bend,v))
}
const cycleStands13=[...(DISTRICT11.cycles||[]),[-322,-475.93,.21],[-319,-476.12,.09],[-600,-342,1.7],[164,-454,.91]];
function skeleton11(){
 function actor(x,y,z,facing,size,style,slope,lean=0){
  const axes=compose11(yaw11(facing),compose11(pitch11(-slope),roll11(lean))).map(t=>times11(t,size));
  const origin=[x,y,z];
  function put(name,p,r=I11,j=0,thumb=0){
   const pos=plus11(origin,rotate11(axes,p)),[a,b,c]=compose11(axes,r);
   const control=name.startsWith('mh15_')?portrait15(name):1;
   queue11[bodyMap11.get(name)].push(...pos,style,...a,j,...b,thumb,...c,control)
  }
  function limb(name,start,end,length){
   const z=unit11(minus11(start,end)),x=unit11(cross11(Y11,z)),y=cross11(z,x);
   put(name,start,[x,y,times11(z,Math.hypot(...minus11(end,start))/length)])
  }
  return {put,limb}
 }
 passTrains11(actor);
 function scooter(put,turnPoint,bar,moving){
  const axle=[.504,0,.982],rot=moving?ride10.odometer:0;
  const lamp=moving?(ride10.brake||keys5.has('s')?2:1):0;
  put('moped',[0,0,0],I11,moving&&!rig11.third?lamp+2:lamp);put('mopedGlass',[0,0,0]);
  put('mopedBack',[-.697,0,.267],pitch11(rot/.267));
  put('mopedFront',turnPoint([.748,0,.286]),compose11(bar,pitch11(rot/.286)));
  put('mopedBar',axle,bar);
  for(const e of [-1,1]){
   const speed=!moving?0:e>0?ride10.v*3.6/100:Math.min(.96,.172+ride10.v*.049+(keys5.has('w')?.117:0));
   put('mopedPointer',[.4571,.098*e,1.1434],compose11(pitch11(-.7),yaw11(2.473-speed*4.946)),moving?1:0)
  }
  if(!moving)put('mopedStand',[0,0,0])
 }
 function digits(put,speed,p,bike=false){
  const patterns=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
  const size=bike?.0148:.037;
  const num=Math.round(clamp(speed,0,99)).toString().padStart(2,'0');
  for(let j=0;j<2;j++){
   for(let c of patterns[+num[j]]){
    const [a,b,h]=({a:[0,1,1],b:[1,.5,0],c:[1,-.5,0],d:[0,-1,1],e:[-1,-.5,0],f:[-1,.5,0],g:[0,0,1]})[c];
    const u=(.5-j)*1.48*size-a*.522*size,w=b*size;
    const r=(h?1:.164)*size,L=(h?.164:.931)*size;
    const dims=bike?[L,r,.0011]:[.0017,r,L];
    put('segment',plus11(p,bike?[w,u,0]:[0,u,w]),I11.map((q,i)=>times11(q,dims[i])),1)
   }
  }
 }
 function machine(ob,bike,walk,phase,i,player){
  const shooting=player&&!bike&&!!hoops11.phase,taking=shooting||player&&!bike&&!!kick11.state,athlete=!!ob.jog||taking;
  if(!bike&&!taking&&(!player||rig11.third&&!rig11.frame.hidden)){
   walker15(ob,phase,walk,i,player);return
  }
  const a=actor(ob.x,ob.y,ob.z,ob.face,ob.scale,taking?11:i,ob.slope,bike?.092*ob.lean:.0);
  const sports={body:taking?'playerTop':'runTop',upper:'runSleeve',lower:'bareArm',thigh:'shorts',shin:'runCalf',shoe:taking?'boots':'shoe'};
  const name11=s=>athlete?sports[s]||s:s;
  const put=(name,p,m,j)=>a.put(name11(name),p,m,j),limb=(name,x,y,l)=>a.limb(name11(name),x,y,l);
  const inside=player&&(!rig11.third||rig11.frame.hidden);
  const gait=Math.sin(phase)*walk,rate=Math.cos(phase);
  const jog=!!ob.jog,watching=ob.seat,trader=ob.trader,work=trader?Math.pow(.5+.5*Math.sin(ob.idle*1.793+i),2):0,covered=!ob.booth&&!jog&&!player&&!bike&&!watching&&climate10.rain>.17&&i%7!==0;
  const bag=!jog&&!player&&!bike&&!watching&&[1,4,9,13].includes(i);
  const motor=player&&bike&&ride10.motor;
  const pivot=motor?[-.154,0,.877+.0027*Math.sin(ob.idle*4.1)]:watching?[-.027,.007,.552+.003*Math.sin(ob.idle*2.03)]:bike?[-.089,.009*Math.sin(phase),.975+.007*Math.sin(phase*2)]:[.0,.024*gait,.914-Math.abs(gait)*.042+.0026*Math.sin(ob.idle*3.2)];
  if(trader)pivot[2]-=.028+.036*work;
  if(shooting)pivot[2]-=.156*hoops11.bend;
  if(jog)pivot[2]+=.063*walk*Math.abs(gait);
  const turn=bike?-ride10.steer*.258:0;
  const bar=yaw11(turn);
  const fork=motor?[.504,0,.982]:[.554,0,0];
  const turnPoint=p=>plus11(fork,rotate11(bar,minus11(p,fork)));
  const spine=trader?compose11(yaw11(.17*Math.sin(ob.idle*1.4+i)),pitch11(.119+.318*work)):motor?pitch11(.177):compose11(yaw11(bike?.047*Math.sin(phase):.087*gait),pitch11(watching?.213:bike?.428:.043+(jog?.125:.048)*walk));
  const torso=q=>plus11(pivot,rotate11(spine,q));
  const head=torso([.043,0,.59]);
  const gaze=compose11(yaw11(player?.166*rig11.orbit:.219*sinIdle(ob.idle,i)),pitch11(trader?.286+.239*work:watching?.284:bike?.038:-.012));
  if(motor){
   scooter(put,turnPoint,bar,true);

  }else if(bike){
   put('bicycle',[0,0,0]);
   put('fork',fork,bar);
   put('wheelBack',[-.478,0,.346],pitch11(ride10.odometer/.346));
   put('wheelFront',turnPoint([.664,0,.346]),compose11(bar,pitch11(ride10.odometer/.346)));
   put('crank',[.114,0,.284],pitch11(phase));
   if(inside)digits(put,ride10.v*3.6,turnPoint([.622,0,1.132]),true)
  }
  if(!inside){
   put('body',pivot,spine);put('mh15_head',head,gaze);
   if(!taking&&!jog&&!watching&&!motor&&(player||i%3===2))put('sack',pivot,spine);
   if(bike)put('helmet',head,gaze);
  }
  for(let e of [-1,1]){
   let ankle,foot,hand;
   const hip=plus11(pivot,[0,.092*e,0]);
   if(motor){
    const support=e===1?clamp(1-ride10.v/1.24,0,1):0;
    ankle=[.109-.184*support,e*(.189+.128*support),.412-.326*support];foot=pitch11(-.086+.112*support);
    hand=turnPoint([.356,.326*e,1.056]);
    put(e===1?'gripleft':'gripright',hand,bar,3);
    hand=plus11(hand,rotate11(bar,[-.077,0,.012]));
   }else if(bike){
    const pedal=[.114-e*.162*Math.cos(phase),.128*e,.284+e*.162*Math.sin(phase)];
    put('pedal',pedal);
    ankle=plus11(pedal,[-.066,0,.088]);foot=pitch11(.016+.117*e*Math.sin(phase));
    hand=turnPoint([.552,.298*e,1.067]);
    put(e===1?'gripleft':'gripright',hand,bar);
    hand=plus11(hand,rotate11(bar,[-.083,0,.016]));
   }else{
    ankle=[e*gait*.268,e*.105,.082+Math.max(0,e*rate)*.093*walk];
    foot=compose11(yaw11(e*.097),pitch11(Math.max(0,e*rate)*.29*walk-.116*e*gait));
    hand=[-.247*e*gait+.073,e*(.222+.026*walk),.852+.058*Math.abs(gait)+.012*sinIdle(ob.idle,i)];
    if(shooting){
     const h=hoops11,r=h.hold;
     ankle=[-.075*e-.032,e*.158,.085+.038*r];
     hand=[h.pose[0]-.054+.082*r*(1-r),h.pose[1]+.128*e,h.pose[2]-.092-.035*r];
    }else if(player&&kick11.state){
      const u=shootPose11();
      if(e<0){ankle=[.556*u,-.104,.083+.228*Math.abs(u)];foot=pitch11(.072-.291*u)}
      hand[0]+=.209*e*u;hand[1]+=.236*e*Math.abs(u);hand[2]+=.104*Math.abs(u)
    }else if(jog){
      ankle=[e*gait*.371-.067*walk,e*.108,.082+Math.max(0,e*rate)*.281*walk+.133*Math.max(0,-e*gait)];
      foot=pitch11(Math.max(0,e*rate)*.81*walk-.31*e*gait);
      hand=[.174-.248*e*gait,.232*e,1.02-.166*e*gait]
    }else if(trader){
     const wave=Math.cos(ob.idle*2.1+i+e*1.32);
     hand=[.424+.168*work+.039*wave,.164*e+.111*wave,.971+.122*wave-.029*work];
     ankle=[-.088*e,.143*e,.083];foot=yaw11(e*.129)
    }else if(watching){
     ankle=[.424+.037*e,e*.164,.082];foot=yaw11(e*.087);
     hand=[.357+.012*e,.064*e,.788+.011*sinIdle(ob.idle,i)];
     if(ob.driver)hand=[.441,e*.176-.023,.827];
     else if(e===-1)put('mh_handset',plus11(hand,[.038,0,.031]),pitch11(-.51));
    }else if(covered&&e===1){
     hand=[.247,.216,1.278+.017*gait];put('umbrella',hand,compose11(pitch11(-.107+.05*gait),roll11(.127+.023*gait)));
    }else if(bag&&e===-1){
     hand[1]=-.264;hand[0]*=.57;put('bag',hand,pitch11(.19*gait))
    }
    put('hand',hand,pitch11(shooting?-.61-.598*hoops11.hold:watching?.049:.291*e*gait))
   }
   const knee=watching?[.389,e*.132,.501]:joint11(hip,ankle,.433,.432,[1,e*.121,.04]);
   limb('thigh',hip,knee,.432);limb('shin',knee,ankle,.417);put('shoe',ankle,foot);
   const shoulder=torso([.016,.185*e,.478]);
   const elbow=joint11(shoulder,hand,.312,.267,shooting?[.12,.47*e,-1]:[-1,.332*e,-.42]);
   if(!inside){limb('upper',shoulder,elbow,.302)}
   if(inside&&bike){
     const close=motor?[.034,.273*e,1.098]:[.229,.289*e,1.049];
     limb('lower',close,hand,.263)
   }else limb('lower',elbow,hand,.263)
  }
 }
 function sinIdle(t,i){return Math.sin(t*.87+i*1.101)}
 if(!$('showB').checked||rail8())return;
 if(!walking){if(span<218)passers15();return}
 coachDraw11(actor,machine);
 for(const [x,y,a,style]of courtyardVehicles11[+fused]){
  if(Math.hypot(x-cx,y-cy)>89||!visible(x,y,2))continue;
  const z=d=>surface7(x+Math.cos(a)*d,y+Math.sin(a)*d)[0];
  const back=z(-.697),front=z(.748),slope=Math.atan((front-back)/1.445);
  const ob=actor(x,y,back+.697*Math.tan(slope)+.001,a,1,style,slope);
  scooter(ob.put,t=>t,I11,false)
 }
 if(kick11.state)playerKeeper11(actor);
 const frame=rig11.frame,ride=ride10;
 if(frame&&!frame.auto){
  const bike=frame.bike;
  if(bike&&!ride10.motor)rideManhattan13(actor,frame);
  else machine({...frame,scale:1,lean:rig11.lean,idle:rig11.idle},bike,rig11.step,bike?rig11.spin:ride.phase,0,true)
 }
 if(frame&&frame.auto&&(!rig11.third||frame.hidden)){
  const {put,limb}=actor(frame.x,frame.y,frame.foot,frame.face,1,0,frame.slope);
  put('cabin',[0,0,0]);
  const steer=compose11(pitch11(.254),compose11(roll11(-drive11.turn*3.84),pitch11(-.254)));
  put('steering',[.574,.349,.994],steer);
  put('buttons11',[.574,.349,.994],steer);put('dash11',[0,0,0]);
  for(let s of [-1,1]){
   const handTurn=clamp(-drive11.turn*3.84,-.864,.864);
   const rim=compose11(pitch11(.254),compose11(roll11(handTurn),pitch11(-.254)));
   const w=compose11(rim,roll11(s*.383));
   const p=plus11([.574,.349,.994],rotate11(w,[0,s*.171,0]));
   put(s>0?'driverLeft':'driverRight',p,w);
   const wrist=plus11(p,rotate11(w,[-.091,s*.017,-.031]));
   const elbow=[.214,.349+.207*s-.081*handTurn,.828+.161*handTurn*s];
   limb('lower',elbow,wrist,.263);
   if(s>0)limb('upper',[.072,.587,1.105],elbow,.313);
  }
  for(let j=0;j<2;j++){
   const speed=Math.abs(drive11.v);
   put('pointer11',[.657,.24+j*.225,.96],roll11(-1.874+4.616*(j===0?Math.min(.94,speed/20):.121+Math.min(.732,speed/15))))
  }
  const t=.5-.5*Math.cos(climate10.clock*(4.23+3.84*climate10.rain));
  const u=.041+1.427*t*clamp(climate10.rain*9.,0,1);
  for(let delta of [.438,-.109]){
   const y=[.756*Math.sin(u),Math.cos(u),-.653*Math.sin(u)];
   const x=[.653,0,.756];
   put('wiper',[1.201,delta,1.012],[x,y,cross11(x,y)])
  }
 }
 // Full bicycle rig retained at street level, including the pedal, fork and brake geometry.
 for(const [x,y,a]of cycleStands13){
  const d=(x-cx)**2+(y-cy)**2+(cz-surface7(x,y)[0])**2;
  if(d>[15,27,42][quality7]**2)continue;
  const height=l=>surface7(x+l*Math.cos(a),y+l*Math.sin(a))[0];
  const back=height(-.533),front=height(.533),slope=Math.atan((front-back)/1.066);
  const {put}=actor(x,y,(back+front)*.5+.002,a,1,1+Math.floor(Math.abs(x*7+y))%12,slope,.097);
  put(d<10**2?'mh_parked':d<23**2?'mh_curb':'mh_far',[0,0,0])
 }
 if(live7&&climate10.rain<.32&&itsSun11().Z>-.031)for(let j=0;j<DISTRICT11.seats.length;j++){
  const [x,y,z,a]=DISTRICT11.seats[j];if((cx-x)**2+(cy-y)**2+(cz-z)**2>[23,41,58][quality7]**2||j%4===3)continue;
  const n=.33*Math.sin(j*321);
  machine({x:x+n*Math.cos(a),y:y+n*Math.sin(a),z,scale:1,face:a+PI*.5,slope:0,idle:rig11.idle,seat:true,person15:j*7+8},false,0,0,1+(j*19)%14,false)
 }
 if(live7)for(const [x,y,a,i,work]of DISTRICT11.vendors||[]){
  if((cx-x)**2+(cy-y)**2>[25,45,73][quality7]**2||Math.hypot(cx-x,cy-y)<.37)continue;
  const idle=rig11.idle+i*3.321;
  const face=a+.112*Math.sin(idle*.631+1.732);
  machine({x,y,z:surface7(x,y)[0]+.003,scale:.918+.024*(i%5),face,idle,booth:true,trader:!!work,slope:0},false,0,0,i,false)
 }
 passers15();
 function passers15(){
 if(live7)for(const p of people7){
  const d=Math.hypot(p.x-cx,p.y-cy,cz-surface7(p.x,p.y)[0]-1);
  if(d>(walking?[27,43,79]:[38,60,95])[quality7])continue;
  const i=p.i+1;
  machine({person15:i,jog:p.jog,x:p.x,y:p.y,z:surface7(p.x,p.y)[0]+.003,scale:.899+.031*(i%5),face:p.yaw11??p.angle,slope:0,idle:rig11.idle},false,p.stride11??1,p.s*(p.jog?3.15:4.77),1+i%14,false)
 }
 }
}

// Manhattan 88bd649 pilot geometry and two-link crank constraints (MIT).
// Manhattan +Z forward, +X left, +Y up were permuted once in manhattan13.js.
function rideManhattan13(actor,f){
 if(!rig11.third)f.cockpit13=[queue11[bodyMap11.get('mh_bar')],queue11[bodyMap11.get('mh_navigator')],cx,cy,cz,Math.cos(heading),Math.sin(heading),Math.cos(elev),Math.sin(elev),rig11.zoom*(spot6?SIX.poses[spot6][5]/18:1.58)];
 const offset=.154,co=Math.cos(f.face),si=Math.sin(f.face);
 const x=f.x+co*offset,y=f.y+si*offset;
 const z=t=>surface7(x+co*t,y+si*t)[0];
 const back=z(-.533),front=z(.533);
 const slope=clamp(Math.atan2(front-back,1.066),-.26,.26);
 const lean=.092*rig11.lean,inside=!rig11.third||f.hidden;
 const {put}=actor(x,y,(back+front)*.5+.002+rig11.air,f.face,1,0,slope,lean);
 const frontAxis=[.323,0,0],turn=yaw11(-ride10.steer*.258);
 const steer=p=>plus11(frontAxis,rotate11(turn,minus11(p,frontAxis)));
 const phase=rig11.spin,roll=pitch11(ride10.odometer/.337),crank=pitch11(phase);
 put('mh_frame',[0,0,0]);put('mh_rear',[-.533,0,.337],roll);
 put('mh_front',steer([.533,0,.337]),compose11(turn,roll));
 put('mh_crank',[-.05,0,.306],crank);
 const age=(performance.now()-(ride10.bell13??-1000))*.001;
 const thumb=clamp(age/.077,0,1)*clamp((.26-age)/.132,0,1);
 const squeeze=ride10.pull13||0;
 for(const id of ['mh_bar','mh_glove'])put(id,frontAxis,turn,squeeze,thumb);
 put('mh_mount',frontAxis,turn);
 put('mh_navigator',steer(MHRide13.loc),compose11(turn,pitch11(MHRide13.tilt)));
 const tap=clamp((age-.063)/.031,0,1)*clamp((.146-age)/.04,0,1);
 put('mh_bell',steer([.356,-.095,0]),compose11(turn,yaw11(-.335*tap)));
 const seconds=minutes7*60+(sec7%60);
 for(const [key,period] of [['handH',43200],['handM',3600],['handS',60]]){
  put('mh_'+key,steer([.206,.244,0]),compose11(turn,yaw11(-2*PI*seconds/period)))
 }
 put('mh_sleeve',[0,0,0],I11,1+ride10.steer);
 if(!inside){
  put('mh_jacket',[0,0,0]);
  // cyclePortrait.js: head pivots inside the collar and counter-rolls in bends.
  const pace=clamp((Math.abs(ride10.v)-.18)/4.42,0,1),effort=pace*pace*(3-2*pace);
  const nod=.026+.014*effort+.44*slope+.011*effort*Math.sin(phase*2-.46);
  const look=clamp(-.235*ride10.steer-.3*lean,-.59,.59)+.022*effort*Math.sin(phase+.38);
  const bank=clamp(-.68*lean,-.28,.28)+.019*effort*Math.sin(phase-.26);
  put('mh15_cycleHead',MHRide13.head,compose11(yaw11(look),compose11(pitch11(nod),roll11(bank))))
 }
 for(const e of [1,-1]){
  const dx=e*.163*Math.sin(phase),dz=e*.163*Math.cos(phase);
  put(e>0?'mh_left':'mh_right',[-.05+dx,.108*e,.306+dz]);
  const hip=[-.23,0,.953],hinge=[.10,0,.61],heel=[-.13,0,.225],ankle=[-.13+dx,0,.398+dz];
  const knee=joint11(hip,ankle,.454,.454,[1,0,0]);
  function link(name,old,end,next,to){
   const a=minus11(end,old),b=minus11(to,next),L=Math.hypot(...a);
   const A=unit11(a),B=unit11(b),X=times11(b,1/L);
   const m=[[X[0]*A[0]+B[2]*A[2],0,X[2]*A[0]-B[0]*A[2]],Y11,
    [X[0]*A[2]-B[2]*A[0],0,X[2]*A[2]+B[0]*A[0]]];
   put(name+(e>0?'L':'R'),minus11(next,rotate11(m,old)),m)
  }
  link('mh_thigh',hip,hinge,hip,knee);link('mh_calf',hinge,heel,knee,ankle)
 }
}

// Same instanced vehicle pass as the other road users. Keep aperture glass in the
// transparent pass so shadows, pedestrians and shopfronts remain visible through it.
const clearUnits11=new Set(['mopedGlass','coachGlass','coachDoorGlass',...FLEET11.glass.map(v=>v.id)].map(n=>bodyMap11.get(n)));
function coachDraw11(actor,machine){
 for(const [x,y,z,a,i] of coach11.boards){
  if(Math.hypot(cx-x,cy-y)<75&&visible(x,y,2))actor(x,y,z,a,1,0,0).put('coachBoard'+i,[0,0,0])
 }
 const b=coach11.unit;
 if(!b||!live7||Math.hypot(cx-b.x,cy-b.y)>171||!visible(b.x,b.y,12)&&!coach11.aboard)return;
 const {put}=actor(b.x,b.y,b.z,b.angle,1,0,b.grade);
 put('coachShell',[0,0,0],I11,b.brake?6:5);
 put('coachGlass',[0,0,0],I11,8+b.wiper);
 for(let [x,width]of [[3.168,1.065],[-.385,1.151]]){
  const d=b.door;
  for(let sign of [-1,1]){
   const loc=[x+sign*width*(.25+.465*d),-1.112-.134*smoothCoach11(d*5.2),.491];
   const matrix=[times11(X11,width/1.058),Y11,Z11];
   put('coachLeaf',loc,matrix);put('coachDoorGlass',loc,matrix,8+b.wiper)
  }
 }
 for(let x of [1.98,-2.275])for(let sign of [-1,1]){
  const theta=x>0?Math.atan(b.curve*4.255/(1-b.curve*.982*sign)):0;
  put('coachWheel',[x,sign*.982,.407],compose11(yaw11(theta),pitch11(b.dist/.407)))
 }
 for(const y of [-.957,.064])put('coachWiper',[3.992,y,1.22],compose11(pitch11(-.091),roll11(b.arm)));
 if(Math.hypot(cx-b.x,cy-b.y)>68)return;
 const rider=(x,y,i)=>{
  const [X,Y,Z]=coachWindow11(b,x,y,.531);
  machine({x:X,y:Y,z:Z,face:b.angle,scale:i===3?1:.928+(i%3)*.031,slope:b.grade,idle:rig11.idle+i*.393,seat:true,driver:i===3},false,0,0,i,false)
 };
 put('coachSeat',[2.782,.581,.539]);rider(2.782,.581,3);
 for(let x of [-3.379,-2.572,-1.791,-.986,-.183,.649,1.576]){
  for(let y of (x< -1.14?[-.841,.821,.351]:x<.301?[.821]:[.821,-.841]))put('coachSeat',[x,y,.539])
 }
 for(let [x,y,i]of [[-3.379,.821,12],[-2.572,-.841,6],[-1.791,.351,7],[-.183,.821,1],[.649,.821,9]])rider(x,y,i)
}

function passTrains11(rig){
 trainPass11=null;
 const span=DISTRICT11.rail?.viaduct;
 if(!span||!walking||!live7||cx>-738||cx<-4561)return;
 const points=span.piers,start=points[0][0],end=points.at(-1)[0];
 const period=73.4;
 for(const [forward,speed,phase] of [[1,61.42,-226],[-1,59.56,1219]]){
  const lane=-2.491*forward;
  const step=speed*period,offset=forward===1?start-227:end+227;
  const along=(phase-offset)*forward+speed*trainClock11;
  for(let u=offset+forward*((along%step+step)%step);forward>0?u<end+226:u>start-226;u+=step*forward){
   const head=highpoint11(u,lane),dist=Math.hypot(...minus11(head,[cx,cy,cz]));
   if(dist>1644)continue;
   if(!trainPass11||dist<trainPass11.dist)trainPass11={head,forward,speed,u,dist};
   for(let j=0;j<8;j++){
    const middle=u-j*forward*25.048;
    if(middle<start-21||middle>end+17)continue;
    const face=j===7?-forward:forward,A=highpoint11(middle-8.734*face,lane),B=highpoint11(middle+8.734*face,lane);
    const [dx,dy,dz]=minus11(B,A),[x,y,z]=times11(plus11(A,B),.5);
    const actual=Math.hypot(x-cx,y-cy,z-cz),lod=actual<110&&quality7===2?0:actual<[145,243,364][quality7]?1:2;
    const {put}=rig(x,y,z,Math.atan2(dy,dx),1,0,Math.atan2(dz,Math.hypot(dx,dy)));
    put('emu'+(j===0||j===7?'Cab':'Car')+lod,[0,0,0],I11,j===7?2:1);
    if((j===2||j===5)&&lod<2)put('emuPan',[2.147,0,0])
   }
  }
 }
}

const actors7=G.createVertexArray(),stream7=G.createBuffer(),arr7=new Float32Array(5*235000);
G.bindVertexArray(actors7);G.bindBuffer(G.ARRAY_BUFFER,stream7);G.bufferData(G.ARRAY_BUFFER,arr7.byteLength,G.DYNAMIC_DRAW);
G.vertexAttribPointer(0,3,G.FLOAT,false,20,0);G.enableVertexAttribArray(0);
G.vertexAttribPointer(1,2,G.FLOAT,false,20,12);G.enableVertexAttribArray(1);G.bindVertexArray(null);
function actorsDraw7(native=false){
 if(span>=218||!free7()&&Math.min(Math.hypot(cx+336,cy+487),Math.hypot(cx-130,cy+1018))>145)return;
 let n=0,ox=0,oy=0,oz=0,c=1,s=0,h=1;
 function point(a,b,z,k,lit=0){
  arr7[n++]=ox+h*(a*c-b*s);arr7[n++]=oy+h*(a*s+b*c);arr7[n++]=oz+h*z;arr7[n++]=k;arr7[n++]=lit
 }
 function ring(x,y,z,rx,ry,top,u,v,k,m=8,dx=0,dy=0,lit=0){
  for(let j=0;j<m;j++){
   let a=j*2*PI/m,b=(j+1)*2*PI/m,r=Math.cos(a),q=Math.sin(a),t=Math.cos(b),p=Math.sin(b);
   point(x+rx*r,y+ry*q,z,k,lit);point(x+rx*t,y+ry*p,z,k,lit);point(x+dx+u*t,y+dy+v*p,top,k,lit);
   point(x+dx+u*t,y+dy+v*p,top,k,lit);point(x+dx+u*r,y+dy+v*q,top,k,lit);point(x+rx*r,y+ry*q,z,k,lit)
  }
 }
 const shadows=(w,d)=>ring(0,0,.016,w,d,.018,.001,.001,0x49473e,14);
 if($('showR').checked&&Math.hypot(cx+336,cy+487)<140){
  for(let dir of [-1,1]){
   ox=cross7+dir*2.1;oy=center7(ox)+dir*5.08;oz=surface7(ox,oy)[0];
   ring(0,0,0,.067,.067,3.9,.05,.05,0x4e544f);
   ring(0,0,3.05,.219,.171,3.95,.219,.171,0x202522,6);
   for(let k=0;k<3;k++){
    let lit=Math.min(signal7(),2)===k;
    ring(-dir*.186,0,3.08+.29*k,.084,.116,3.292+.29*k,.084,.116,lit?[0x29ce8e,0xffb330,0xff392a][k]:0x2f312b,9,0,0,+lit);
   }
   ring(0,0,2.06,.107,.114,2.34,.107,.114,signal7()===3?0x36cfaa:0xd84128,8,0,0,.86);
  }
 }
 // Roadside cycle racks use the same instance batches as the courtyards.
 if(kick11.state)n=ballDraw11(arr7,n);
 if(hoops11.phase)n=hoopDraw11(arr7,n);
 if(!n)return;
 if(native)return arr7.subarray(0,n);G.uniform1i(loc.part,12);G.bindVertexArray(actors7);G.bindBuffer(G.ARRAY_BUFFER,stream7);
 G.bufferSubData(G.ARRAY_BUFFER,0,arr7,0,n);G.drawArrays(G.TRIANGLES,0,n/5)
}
// Truncate an icosahedron into its twelve pentagons and twenty hexagons.
// Each panel is curved independently with a dark stitched recess.
function panels11(){
 const p=[],g=(1+Math.sqrt(5))*.5,out=[];
 for(let x of [-1,1])for(let y of [-g,g])p.push([x,y,0],[y,0,x],[0,x,y]);
 const adj=p.map(a=>p.filter(b=>Math.abs(Math.hypot(...minus11(a,b))-2)<1e-4));
 const cut=(a,b)=>unit11(plus11(times11(a,2),b));
 function patch(points,c){
  let center=unit11(points.reduce(plus11,[0,0,0]));
  if(dot11(cross11(minus11(points[0],center),minus11(points[1],center)),center)<0)points.reverse();
  for(let j=0;j<points.length;j++){
   const a=points[j],b=points[(j+1)%points.length];
   const edge=v=>times11(v,.977);
   const inner=v=>unit11(plus11(v,times11(center,.053)));
   const U=edge(a),V=edge(b),u=inner(a),v=inner(b);
   const mid=q=>unit11(plus11(q,center)),i=mid(a),l=mid(b);
   out.push([center,i,l,c],[i,u,v,c],[i,v,l,c],[u,U,V,0x303435],[u,V,v,0x555856])
  }
 }
 for(let i=0;i<p.length;i++){
  const a=p[i],n=adj[i],F=unit11(cross11(a,Z11)),S=unit11(cross11(a,F));
  const angle=q=>Math.atan2(dot11(q,S),dot11(q,F));
  n.sort((u,v)=>angle(u)-angle(v));
  patch(n.map(t=>cut(a,t)),0x24303d);
  for(let j=0;j<5;j++){
   const b=n[j],c=n[(j+1)%5];
   if(p.indexOf(b)<i||p.indexOf(c)<i)continue;
   patch([cut(a,b),cut(b,a),cut(b,c),cut(c,b),cut(c,a),cut(a,c)],0xf2eee0)
  }
 }
 return out
}
function ballDraw11(buf,n){
 const k=kick11,[a,b,c]=k.ball,[x,y]=pitchPoint11(a,b,k.axis);
 const m=k.mesh??=panels11();if(n+m.length*15>buf.length)return n;
 const R=compose11(yaw11(k.axis+k.yaw),compose11(pitch11(.272+k.spin),roll11(.232)));
 for(let f of m)for(let j=0;j<3;j++){
  const v=rotate11(R,f[j]);
  buf[n++]=x+.11*v[0];buf[n++]=y+.11*v[1];buf[n++]=22.976+c+.11*v[2];
  buf[n++]=f[3];buf[n++]=0
 }
 return n
}
function playerKeeper11(actor){
 const k=kick11,[x,y]=pitchPoint11(50.17,k.guard,k.axis);
 const {put,limb}=actor(x,y,22.977+k.dive*.289,k.axis+PI,1.021,8,0);
 const z=.782+.022*Math.sin(k.touch*6.73)+k.dive*.098;
 const hip=[0,0,z],axis=compose11(roll11(k.lean*.605),pitch11(.254)),torso=a=>plus11(hip,rotate11(axis,a));
 put('keeperTop',hip,axis);put('mh15_keeper',torso([.031,0,.596]),pitch11(-.074));
 for(let e of [-1,1]){
   const pelvis=plus11(hip,[0,.095*e,0]),h=[-.071,.323*e+k.lean*.27,.083+.181*k.dive];
   const knee=joint11(pelvis,h,.433,.432,[1,e*.39,.0]);
   limb('shorts',pelvis,knee,.432);limb('runCalf',knee,h,.417);put('boots',h,yaw11(e*.19));
   const a=torso([.016,.187*e,.481]),hand=torso([.231,.663*e,-.047+.17*k.dive+.37]);
   const elbow=joint11(a,hand,.312,.267,[-1,.43*e,-.61]);
   limb('runSleeve',a,elbow,.302);limb('bareArm',elbow,hand,.263);put('keeperHand',hand,compose11(roll11(1.24*e),pitch11(-.23)))
 }
}
function penaltyShade11(){
 const k=kick11,[a,b,h]=k.ball;
 const [x,y]=pitchPoint11(a,b,k.axis),[u,v]=pitchPoint11(50.17,k.guard,k.axis);
 patch11(x,y,k.axis,.21+h*.135,.195+h*.126,.753/(1+2*h),.021);
 patch11(u,v,k.axis,.617,.773,.524-.289*k.dive,.109)
}

// A grooved, rotating ball. Two meridians and two curved seams cut into
// the pebbled orange shell, drawn using the shared live-actor stream.
function hoopShell11(){
 const m=[],A=44,B=24;
 function p(i,j){
  const a=2*PI*i/A,b=PI*(j/B-.5);
  return [Math.cos(b)*Math.cos(a),Math.cos(b)*Math.sin(a),Math.sin(b)]
 }
 for(let i=0;i<A;i++)for(let j=0;j<B;j++){
  const a=p(i,j),b=p(i+1,j),c=p(i+1,j+1),d=p(i,j+1);
  let col=[0xc3531d,0xcc5923,0xc75622,0xbf501b][(i*11+j*31+Math.floor(i*j/12))%4];
  if(j)m.push([a,b,c,col]);if(j+1<B)m.push([a,c,d,col])
 }
 function seam(f){
  const t=64;
  function edge(i,q){
   let u=i/t*PI*2,v=f(u),axis=unit11(cross11(v,minus11(f(u+.02),f(u-.02))));
   return times11(unit11(plus11(v,times11(axis,q*.025))),1.009)
  }
  for(let i=0;i<t;i++){
   let a=edge(i,-1),b=edge(i,1),c=edge(i+1,1),d=edge(i+1,-1);
   m.push([a,b,c,0x392523],[a,c,d,0x211d1a])
  }
 }
 seam(t=>[Math.cos(t),Math.sin(t),0]);seam(t=>[0,Math.cos(t),Math.sin(t)]);
 for(let s of [-1,1])seam(t=>unit11([Math.cos(t),s*(.344+.74*Math.sin(t)**2),Math.sin(t)]));
 return m
}
function hoopDraw11(a,n){
 const o=hoops11;if(o.out||o.phase==='done')return n;
 const m=o.mesh??=hoopShell11();if(n+m.length*15>a.length)return n;
 const rot=compose11(yaw11(o.theta+.182),compose11(pitch11(-o.angle),roll11(.367)));
 for(const f of m)for(let i=0;i<3;i++){
  const v=rotate11(rot,f[i]);
  for(let j=0;j<3;j++)a[n++]=o.pos[j]+.12*v[j];
  a[n++]=f[3];a[n++]=0
 }
 return n
}
function hoopShade11(){
 const o=hoops11;if(o.out||o.phase==='done')return;
 const [x,y,z]=o.pos,h=Math.max(.11,z-DISTRICT11.basket.z);
 patch11(x,y,o.theta,.202+h*.177,.194+h*.154,.756/(1+h*1.774),.045)
}

// A camera-local orthographic projection shared by both realtime backends.
// Alpha carries soft occlusion. RGB stores illumination from road and moving lamps.
// The sheet is sampled on floors only. Instanced oriented patches never cover the sky.
const sheet11={x:0,y:0,n:0,points:new Float32Array(4096*12)};
function patch11(x,y,a,w,h,density,edge=.76,R=0,G=0,B=0,type=0){
 const sh=sheet11;
 if(Math.abs(x-sh.x)>64+w||Math.abs(y-sh.y)>64+h||sh.n>=4096)return;
 const j=sh.n++*12,p=sh.points;
 p[j]=x-sh.x;p[j+1]=y-sh.y;p[j+2]=w;p[j+3]=h;p[j+4]=Math.cos(a);p[j+5]=Math.sin(a);
 p[j+6]=edge;p[j+7]=type;p[j+8]=R;p[j+9]=G;p[j+10]=B;p[j+11]=density
}
function carPatch11(x,y,a,body,moving,lit,stop){
 if(Math.abs(x-cx)>77||Math.abs(y-cy)>77)return;
 const info=wheelInfo11[3*body],len=(info.length||4.55)*.5,width=info.width*.5;
 const c=Math.cos(a),s=Math.sin(a);
 patch11(x,y,a,len*1.345,width*1.721,.535,.32);
 patch11(x,y,a,len*1.062,width*1.081,.525,.58);
 for(let dir of [-1,1])for(let side of [-1,1]){
  const u=info.axle*dir+info.bias,v=info.track*side;
  patch11(x+u*c-v*s,y+u*s+v*c,a,.56,.325,.62,.11)
 }
 if(!moving||!lit)return;
 for(let sign of [-1,1]){
   const w=sign*width*.744;
   patch11(x+(len+.15)*c-w*s,y+(len+.15)*s+w*c,a+sign*.038,15.36,3.77,0,.1,.462,.552,.591,1);
   patch11(x-(len+.299)*c-w*s,y-(len+.299)*s+w*c,a,1.142,.631,0,.1,stop?.824:.213,.023,.009)
 }
}
function buildSheet11(){
 const sh=sheet11;sh.x=Math.round(cx*8)*.125;sh.y=Math.round(cy*8)*.125;sh.n=0;
 if(!walking||rail8())return;
 if(kick11.state)penaltyShade11();
 if(hoops11.phase)hoopShade11();
 const lit=itsSun11().Z<.316||climate10.cloud>.56;
 if($('showB').checked){
  for(let [x,y,a,w,d,k]of DISTRICT11.shades||[])patch11(x,y,a,w,d,k,.366);
  if(live7)for(let [x,y,a]of DISTRICT11.vendors||[])footPatch11(x,y,a,0);
  for(let c of parked11)carPatch11(c.x,c.y,c.angle,c.body,false);
  if(live7)for(let c of traffic7)carPatch11(c.x,c.y,c.angle??(c.dir===1?.05993:PI+.05993),c.body??[0,1,2,3,0][c.i%5],true,lit,c.brake||c.v<.1);
  if(live7&&coach11.unit){
   const b=coach11.unit,a=b.angle;
   patch11(b.x,b.y,a,5.61,1.928,.51,.32);
   patch11(b.x,b.y,a,4.16,1.286,.69,.624);
   for(let l of [-2.275,1.98])for(let t of [-1,1]){
    const [x,y]=coachWindow11(b,l,t,.0);patch11(x,y,a,.589,.331,.79,.164)
   }
   if(lit)for(let e of [-1,1]){
    const [x,y]=coachWindow11(b,4.129,.821*e,0);patch11(x,y,a+.035*e,17.5,3.7,0,.08,.53,.563,.61,1)
   }
  }
  if(drive11.active)carPatch11(drive11.x,drive11.y,drive11.angle,drive11.body,true,lit,drive11.brake);
  for(let [x,y,a]of DISTRICT11.cycles||[])patch11(x,y,a,1.09,.39,.462,.12);
  for(const [x,y,a]of courtyardVehicles11[+fused]){
   patch11(x,y,a,1.28,.638,.522,.14);
   for(const u of [-.697,.748])patch11(x+u*Math.cos(a),y+u*Math.sin(a),a,.29,.171,.872,.27)
  }
  for(const f of shadeDoves15)patch11(f.x,f.y,f.a,.183,.096,.671,.19);
  if(live7)for(let p of people7)footPatch11(p.x,p.y,p.angle,p.s);
  if(free7()&&!drive11.active&&rig11.frame){
   let f=rig11.frame;
   if(ride10.bike)patch11(f.x,f.y,f.face,1.27,.376,.514,.12);
   else footPatch11(f.x,f.y,f.face,ride10.phase*.22,rig11.air);
  }
  if(lit)for(let [x,y,z,r,g,b,d]of DISTRICT11.lights)patch11(x,y,0,d,d,0,.015,.818*r,.818*g,.818*b);
  for(let [x,y,angle,w,h,amp]of DISTRICT11.beds)patch11(x,y,angle,w,h,amp,.171);
  for(let bank of [DISTRICT11.solids,DISTRICT11.epochs[+fused].solids])for(let ring of bank){
   if(ring.length!==4)continue;
   const x=(ring[0][0]+ring[2][0])*.5,y=(ring[0][1]+ring[2][1])*.5;
   if(Math.abs(x-cx)>78||Math.abs(y-cy)>78)continue;
   let [u,v]=minus11xy(ring[1],ring[0]),[dx,dy]=minus11xy(ring[2],ring[1]);
   patch11(x,y,Math.atan2(v,u),Math.hypot(u,v)*.5+.361,Math.hypot(dx,dy)*.5+.31,.423,.46)
  }
  const sign=-336;
  patch11(sign,-508.67,.0143,31.4,3.466,.543,.507);
  for(let x of [-8.77,-6.06,5.76,9.49])patch11(sign+x,-505.6,.021,1.66,1.44,.27,.08);
  patch11(-306.231,-498.28,1.588,10.725,2.59,.454,.426);
  patch11(-301.6,-473.899,-.039,28.132,2.31,.461,.511);
  patch11(-414.14,-499.122,-.019,17.91,3.004,.527,.52);
  patch11(-254,-606.173,.006,24.7,4.78,.43,.45);
  patch11(134.35,-1019.047,1.571,21,3.85,.456,.51)
 }
 if($('trees').checked){
  const ix=Math.floor(cx/48),iy=Math.floor(cy/48);
  for(let i=ix-2;i<=ix+2;i++)for(let j=iy-2;j<=iy+2;j++){
   const a=treeCells11.get(4096*i+j)?.[2];if(!a)continue;
   for(let k=0;k<a.length;k+=4){
    let h=a[k+3];if(h<.19)continue;
    const rad=Math.min(3.851,.361*h+.233);
    patch11(a[k],a[k+1],0,rad,rad,h>7.5?.488:h>1.85?.395:.38,.073);
    if(h>3)patch11(a[k],a[k+1],0,.52,.52,.591,.0)
   }
  }
 }
}
function footPatch11(x,y,a,s,h=0){
 const pressure=clamp(1.-h*1.2,.22,1);
 patch11(x,y,a,.711,.501,.508*pressure,.027);
 for(let d of [-1,1]){
  let dx=.201*d*Math.sin(s*4.68),dy=.094*d;
  patch11(x+dx*Math.cos(a)-dy*Math.sin(a),y+dx*Math.sin(a)+dy*Math.cos(a),a,.253,.173,.63*pressure,.09)
 }
}
const maskGL11=G.createTexture();
G.activeTexture(G.TEXTURE6);G.bindTexture(tex,maskGL11);G.texImage2D(tex,0,G.RGBA8,1024,1024,0,G.RGBA,G.UNSIGNED_BYTE,null);
G.texParameteri(tex,G.TEXTURE_MIN_FILTER,G.LINEAR);G.texParameteri(tex,G.TEXTURE_MAG_FILTER,G.LINEAR);
G.uniform1i(G.getUniformLocation(P,'contact11'),6);
const anchor11=G.getUniformLocation(P,'contactOrigin11');
G.activeTexture(G.TEXTURE0);
const maskFbo11=G.createFramebuffer();G.bindFramebuffer(fbo,maskFbo11);G.framebufferTexture2D(fbo,G.COLOR_ATTACHMENT0,tex,maskGL11,0);G.bindFramebuffer(fbo,null);
const maskPipe11=G.createProgram();
for(let [stage,src]of [
 [G.VERTEX_SHADER,`#version 300 es
 layout(location=0)in vec4 dims;layout(location=1)in vec4 axis;layout(location=2)in vec4 energy;
 out vec4 uv;out vec4 rgb;
 void main(){
  vec2 p=vec2((gl_VertexID&1)==0?-1.:1.,gl_VertexID<2?-1.:1.);
  vec2 q=vec2(axis.w>.5?.5+.5*p.x:p.x,p.y);
  gl_Position=vec4((dims.xy+mat2(axis.xy,vec2(-axis.y,axis.x))*(q*dims.zw))/64.,0.,1.);
  uv=vec4(q,axis.zw);rgb=energy;
 }`],
 [G.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec4 uv;in vec4 rgb;out vec4 color;
 void main(){
   vec2 q=abs(uv.xy);
   float d=mix(length(q),max(q.x,q.y),uv.z*.917);
   float alpha=1.-smoothstep(uv.z*.621,1.,d);
   if(uv.w>.5){
    float h=q.y/(.157+.883*q.x);
    alpha=(1.-smoothstep(.14,1.,h))*smoothstep(.005,.136,q.x)*(1.-smoothstep(.11,1.,q.x));
   }
   color=rgb*alpha;
 }`]]){
 const sh=G.createShader(stage);G.shaderSource(sh,src);G.compileShader(sh);
 if(!G.getShaderParameter(sh,G.COMPILE_STATUS))throw Error(G.getShaderInfoLog(sh));
 G.attachShader(maskPipe11,sh)
}
G.linkProgram(maskPipe11);if(!G.getProgramParameter(maskPipe11,G.LINK_STATUS))throw Error(G.getProgramInfoLog(maskPipe11));
const maskVAO11=G.createVertexArray(),maskBuffer11=G.createBuffer();
G.bindVertexArray(maskVAO11);G.bindBuffer(G.ARRAY_BUFFER,maskBuffer11);G.bufferData(G.ARRAY_BUFFER,sheet11.points.byteLength,G.DYNAMIC_DRAW);
for(let i=0;i<3;i++){
 G.enableVertexAttribArray(i);G.vertexAttribPointer(i,4,G.FLOAT,false,48,i*16);G.vertexAttribDivisor(i,1)
}
G.bindVertexArray(null);
function maskPassGL11(){
 if(!walking||rail8())return;
 G.useProgram(maskPipe11);G.bindFramebuffer(fbo,maskFbo11);
 G.viewport(0,0,1024,1024);G.clearColor(0,0,0,0);G.clear(G.COLOR_BUFFER_BIT);
 G.disable(G.DEPTH_TEST);G.enable(G.BLEND);G.blendFunc(G.ONE,G.ONE);
 G.bindVertexArray(maskVAO11);G.bindBuffer(G.ARRAY_BUFFER,maskBuffer11);
 if(sheet11.n){
  G.bufferSubData(G.ARRAY_BUFFER,0,sheet11.points,0,sheet11.n*12);
  G.drawArraysInstanced(G.TRIANGLE_STRIP,0,4,sheet11.n)
 }
 G.bindVertexArray(null);G.bindFramebuffer(fbo,null);G.disable(G.BLEND);G.enable(G.DEPTH_TEST);
 G.useProgram(P);G.uniform2f(anchor11,sheet11.x,sheet11.y)
}

// Native WebGPU camera renderer. Map picking, historical overlays and fallback remain on GL.
async function buildGPU7(){
 const adapter=await navigator.gpu?.requestAdapter({powerPreference:'high-performance'});
 if(!adapter||adapter.info?.isFallbackAdapter)throw Error('浏览器未提供 WebGPU 适配器');
 const dev=await adapter.requestDevice(),q=dev.queue;
 const screen=$('wg7'),ctx=screen.getContext('webgpu'),fmt=navigator.gpu.getPreferredCanvasFormat();
 ctx.configure({device:dev,format:fmt,alphaMode:'opaque'});
 dev.lost.then(e=>failGPU7(e.message||'设备已断开'));
 dev.onuncapturederror=e=>failGPU7(e.error.message);
 dev.pushErrorScope('validation');
 const B=GPUBufferUsage,T=GPUTextureUsage,st=GPUShaderStage;
 function buffer7(data,usage){
  const capacity=Math.max(4,Math.ceil(data.byteLength/4)*4);
  const b=dev.createBuffer({size:capacity,usage:usage|B.COPY_DST,mappedAtCreation:true});
  new Uint8Array(b.getMappedRange()).set(new Uint8Array(data.buffer,data.byteOffset,data.byteLength));b.unmap();return b
 }
 const u=buffer7(new Float32Array(48),B.UNIFORM),flora=buffer7(streamTrees11,B.VERTEX);let drawnGPU11=-1;
 const wheels11=buffer7(units11,B.VERTEX);
 const bones15=buffer7(poseRows15,B.STORAGE);
 const moving=dev.createBuffer({size:arr7.byteLength,usage:B.VERTEX|B.COPY_DST});
 const vp=new Map(),ip=new Map();
 function cache(pool,key,how){
  if(!pool.has(key))pool.set(key,buffer7(key,how));return pool.get(key)
 }
 function drop(v){
  const m=sources7.get(v);if(!m)return;
  if(vp.has(m.a)){vp.get(m.a).destroy();vp.delete(m.a)}
  if(ip.has(m.i)){ip.get(m.i).destroy();ip.delete(m.i)}
 }
 const mod=dev.createShaderModule({code:WORLD7.replace('CONFLICT',String(ids.get('HL-FA0FB7DE5')+1))}),post=dev.createShaderModule({code:RESOLVE7}),stratus=dev.createShaderModule({code:CLOUD11}),lab11=dev.createShaderModule({code:FILM11});
 for(let m of [mod,post,stratus,lab11]){
  let log=await m.getCompilationInfo();let errs=log.messages.filter(x=>x.type==='error');
  if(errs.length)throw Error(errs.map(x=>x.lineNum+' '+x.message).join(' / '))
 }
 function texture(w,h,format='rgba8unorm',layers=1,levels=1){
  return dev.createTexture({size:[w,h,layers],format,mipLevelCount:levels,usage:T.TEXTURE_BINDING|T.RENDER_ATTACHMENT|(format.startsWith('depth')?0:T.COPY_DST)})
 }
 function image7(im){
  let t=texture(im.width,im.height);q.copyExternalImageToTexture({source:im},{texture:t},[im.width,im.height]);return t
 }
 const atlas=texture(256,256),cover7=image7(cover),sign=image7(art),skins=texture(768,768,'rgba8unorm',skin.length,10);
 q.writeTexture({texture:atlas},pal,{bytesPerRow:1024},[256,256]);
 for(let i=0;i<skin.length;i++){
  let im=skin[i];
  for(let m=0;m<10;m++){
   let size=Math.max(1,768>>m);let c=new OffscreenCanvas(size,size),ct=c.getContext('2d');
   ct.drawImage(im,0,0,size,size);q.copyExternalImageToTexture({source:c},{texture:skins,mipLevel:m,origin:[0,0,i]},[size,size]);im=c
  }
 }
 const faces15=texture(1254,1942,'rgba8unorm',1,9);
 for(let i=0;i<9;i++){
  const w=1254>>i,h=1942>>i;
  const c=new OffscreenCanvas(w,h);c.getContext('2d').drawImage(MHStreet15.image,0,0,w,h);
  q.copyExternalImageToTexture({source:c},{texture:faces15,mipLevel:i},[w,h])
 }
 const horizonTex11=texture(2048,2048);
 q.writeTexture({texture:horizonTex11},HORIZON11.sky,{bytesPerRow:8192},[2048,2048]);
 const horizonView11=horizonTex11.createView();
 const hb=HABITAT11,bioCover=texture(hb.size,hb.rows||hb.size);q.writeTexture({texture:bioCover},hb.coeff,{bytesPerRow:4*hb.size},[hb.size,hb.rows||hb.size]);
 let shadow7=texture(2048,2048,'depth32float');
 const sampler=dev.createSampler({addressModeU:'repeat',addressModeV:'repeat',magFilter:'linear',minFilter:'linear',mipmapFilter:'linear',maxAnisotropy:4});
 const comparison=dev.createSampler({compare:'less-equal',minFilter:'linear',magFilter:'linear'});
 const uniforms=dev.createBindGroupLayout({entries:[{binding:0,visibility:st.VERTEX|st.FRAGMENT,buffer:{}},{binding:1,visibility:st.VERTEX,buffer:{type:"read-only-storage"}}]});
 const textures7=dev.createBindGroupLayout({entries:[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(binding=>({binding,visibility:st.FRAGMENT,...(binding<5||binding>=7?{texture:{viewDimension:binding===3?'2d-array':'2d',sampleType:binding===4?'depth':'float'}}:{sampler:{type:binding===5?'filtering':'comparison'}})}))});
 const layout=dev.createPipelineLayout({bindGroupLayouts:[uniforms,textures7]}),shadowLayout=dev.createPipelineLayout({bindGroupLayouts:[uniforms]});
 function bind(layout,r){return dev.createBindGroup({layout,entries:r.map((resource,binding)=>({binding,resource}))})}
 // Preintegrate light and transmittance. Reuse optical depth until cloud cover or the sun moves.
 const side11=1280, dome11=texture(side11,side11);
 const skyPass=dev.createRenderPipeline({layout:'auto',vertex:{module:stratus,entryPoint:'vs'},fragment:{module:stratus,entryPoint:'fs',targets:[{format:'rgba8unorm'}]}});
 const field11=dev.createTexture({dimension:'3d',size:[64,64,64],format:'r8unorm',usage:T.TEXTURE_BINDING|T.COPY_DST});
 let seed11=270249;const a11=new Uint8Array(64**3);
 for(let i=0;i<a11.length;i++){seed11=(Math.imul(seed11,1664525)+1013904223)|0;a11[i]=seed11>>>24}
 q.writeTexture({texture:field11},a11,{bytesPerRow:64,rowsPerImage:64},[64,64,64]);
 const trilinear=dev.createSampler({addressModeU:'repeat',addressModeV:'repeat',addressModeW:'repeat',magFilter:'linear',minFilter:'linear'});
 const skyU=buffer7(new Float32Array(8),B.UNIFORM);
 const skyIn=bind(skyPass.getBindGroupLayout(0),[field11.createView(),trilinear,{buffer:skyU}]);
 let previousSky=[-5,-5,-5,-5,-1],lastSkyTick=-999;
 const rearColor=texture(608,192,'rgba16float'),rearNormal=texture(608,192),rearZ=texture(608,192,'depth32float');
 const backU=buffer7(new Float32Array(48),B.UNIFORM);
 const gu=bind(uniforms,[{buffer:u},{buffer:bones15}]),guBack=bind(uniforms,[{buffer:backU},{buffer:bones15}]),worldIn11=[atlas.createView(),cover7.createView(),sign.createView(),skins.createView({dimension:'2d-array'}),shadow7.createView(),sampler,comparison,dome11.createView()];
 const contactView11=texture(1152,1152).createView();
 const maskVbo11=buffer7(sheet11.points,B.VERTEX);
 const maskShader11=dev.createShaderModule({code:MASK11});
 const add11={operation:'add',srcFactor:'one',dstFactor:'one'};
 const maskPipeline11=dev.createRenderPipeline({layout:'auto',primitive:{topology:'triangle-strip'},
  vertex:{module:maskShader11,entryPoint:'vs',buffers:[{arrayStride:48,stepMode:'instance',
   attributes:[0,1,2].map(i=>({shaderLocation:i,offset:16*i,format:'float32x4'}))}]},
  fragment:{module:maskShader11,entryPoint:'fs',targets:[{format:'rgba8unorm',blend:{color:add11,alpha:add11}}]}});
 const dashScreen11=dev.createTexture({size:[640,400],format:'rgba8unorm',usage:T.TEXTURE_BINDING|T.COPY_DST|T.RENDER_ATTACHMENT});
 let dashEpoch11=-1;
 let gt=bind(textures7,[...worldIn11,rearColor.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]),gtBack=bind(textures7,[...worldIn11,atlas.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]);
 const pipes={},building11=[];
 const pipeline11=(slot,spec)=>building11.push(dev.createRenderPipelineAsync(spec).then(pipe=>{pipes[slot]=pipe}));
 for(let depth of [false,true])for(let k of [0,3,4,5,6,8]){
  if(depth&&!k)continue;
  let stride=k===6?4:k;
  let buffers=k?[{arrayStride:stride*4,attributes:[{shaderLocation:0,format:'float32x3',offset:0},{shaderLocation:1,format:stride===4?'float32':'float32x2',offset:stride===3?0:12}]}]:[];
  if(k===6)buffers.push({arrayStride:16,stepMode:'instance',attributes:[{shaderLocation:2,format:'float32x4',offset:0}]});
  if(k===8){
   buffers[0].attributes.push({shaderLocation:3,format:'float32x3',offset:20});
   buffers.push({arrayStride:64,stepMode:'instance',attributes:[4,5,6,7].map(shaderLocation=>({shaderLocation,format:'float32x4',offset:(shaderLocation-4)*16}))})
  }
  if((k===4||k===8)&&!depth)pipeline11(k===4?24:23,{layout,
    vertex:{module:mod,entryPoint:k===4?'vs':'vehicle',buffers},
    fragment:{module:mod,entryPoint:k===4?'shopGlass14':'windscreen',targets:[
      {format:'rgba16float',writeMask:7,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'zero',dstFactor:'one'}}},
      {format:'rgba8unorm',writeMask:0}]},
    depthStencil:{format:'depth32float',depthWriteEnabled:false,depthCompare:'less-equal'}});
  pipeline11(k+(depth?10:0),{layout:depth?shadowLayout:layout,
    vertex:{module:mod,entryPoint:k===8?(depth?'vehicleCast':'vehicle'):depth?(k===6?'castTree':'shadowVertex'):(k===6?'tree':k?'vs':'screen'),buffers},
    fragment:depth?undefined:{module:mod,entryPoint:k?'paint':'background',targets:[{format:'rgba16float'},{format:'rgba8unorm'}]},
    depthStencil:{format:'depth32float',depthWriteEnabled:!!k,depthCompare:'less-equal',depthBias:depth?1:0,depthBiasSlopeScale:depth?1.45:0}})
 }
 const screen11=(module,entryPoint,format='rgba16float')=>dev.createRenderPipelineAsync({layout:'auto',vertex:{module,entryPoint:'vs'},fragment:{module,entryPoint,targets:[{format}]}});
 const [film,bloom11,blur11,end11]=await Promise.all([screen11(post,'fs'),screen11(lab11,'bloom'),screen11(lab11,'diffuse'),screen11(lab11,'finish',fmt),...building11]);
 const bilinear11=dev.createSampler({magFilter:'linear',minFilter:'linear'});
 let near11,wide11,gb11,gd11,ge11,prev11=null,hist11=[],idx11=0,tick11=0;
 const offsets11=[[.0,-.1667],[-.25,.1667],[.25,-.3889],[-.375,-.05556],[.125,.27778],[-.125,-.27778],[.375,.05556],[-.4375,.38889]].map(([x,y])=>[x+.0546875,y]);
 let error=await dev.popErrorScope();if(error)throw Error(error.message);
 let color,zbuf,normals,gpost,w=0,h=0,initialized=false,draws=0;
 function renderGPU7(update){
  const shadowSide11=Math.min(dev.limits.maxTextureDimension2D,ultra11?4096:[1024,1536,2048][quality7]);
  if(shadow7.width!==shadowSide11){
   shadow7.destroy();shadow7=texture(shadowSide11,shadowSide11,'depth32float');
   worldIn11[4]=shadow7.createView();
   gt=bind(textures7,[...worldIn11,rearColor.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]);
   gtBack=bind(textures7,[...worldIn11,atlas.createView(),contactView11,bioCover.createView(),dashScreen11.createView(),horizonView11,faces15.createView()]);
   update=true;prev11=null
  }
  if(canvas.width!==w||canvas.height!==h){
   w=screen.width=canvas.width;h=screen.height=canvas.height;
   normals?.destroy();normals=texture(w,h);color?.destroy();zbuf?.destroy();color=texture(w,h,'rgba16float');zbuf=texture(w,h,'depth32float');
   prev11=null;idx11=0;
   for(let t of hist11)t.destroy();near11?.destroy();wide11?.destroy();
   hist11=[texture(w,h,'rgba16float'),texture(w,h,'rgba16float')];
   near11=texture(Math.ceil(w/4),Math.ceil(h/4),'rgba16float');wide11=texture(Math.ceil(w/16),Math.ceil(h/16),'rgba16float');
   gpost=hist11.map((_,i)=>bind(film.getBindGroupLayout(0),[color.createView(),zbuf.createView(),{buffer:u},normals.createView(),bilinear11,hist11[1-i].createView()]));
   let io11=(t,p,others=[])=>bind(p.getBindGroupLayout(0),[t.createView(),bilinear11,{buffer:u},...others]);
   gb11=hist11.map(t=>io11(t,bloom11));gd11=io11(near11,blur11);
   ge11=hist11.map(t=>io11(t,end11,[near11.createView(),wide11.createView(),zbuf.createView()]));update=true
  }
  const {day,warm,light:[x,y,z]}=itsSun11(),d=Math.hypot(x,y);
  let lens=rig11.zoom*(spot6?SIX.poses[spot6][5]/18:1.58);
  if((drive11.active||ride10.motor)&&!rig11.third)lens=.815*rig11.zoom;
  const eye11=[cx,cy,cz,Math.max(1.12,lens*w/h),Math.cos(heading),Math.sin(heading),Math.cos(elev),Math.sin(elev)];
  const reuse=quality7===2&&prev11&&prev11.site===spot6&&prev11.season===season11&&prev11.quality===quality7&&Math.abs(prev11.day-day)<.11&&Math.abs(prev11.time-minutes7)<22&&
   prev11.cam.every((t,i)=>Math.abs(t-eye11[i])<(i<3?3.17:.165))&&Math.abs(climate10.cloud-prev11.cloud)<.17;
  const jit=quality7===2?offsets11[tick11%8]:[0,0];
  const agl11=Math.max(1.7,cz-(rail8()?0:ground(cx,cy)));
  const extent11=(fly8.has(spot6)||rig11.drone||agl11>11.)?clamp(86+agl11*1.89,94,642):free7()?(ultra11?86:54):90;
  const uniforms11=new Float32Array([...eye11,x,y,z,extent11,-y/d,x/d,0,0,-z*x/d,-z*y/d,d,0,day,warm,climate10.cloud,climate10.rain,w,h,climate10.clock,quality7,rail8()?-1:+fused+2*Number(ride10.bike),climate10.mist,climate10.wind,climate10.wet,
   ...(prev11?.cam||eye11),...jit,reuse?1:0,quality7===2?tick11%8:0,...lensUniforms11(lens)]);
  if(coach11.aboard&&coach11.view!==2&&Math.hypot(cx-coach11.unit.x,cy-coach11.unit.y)<2.968)uniforms11[28]+=4;
  uniforms11[15]=sheet11.x;uniforms11[19]=sheet11.y;
  q.writeBuffer(u,0,uniforms11);
  const mirrors=!!(rig11.frame&&(drive11.active&&!drive11.visible||ride10.motor&&!rig11.third));
  if((mirrors||ride10.bike)&&dashEpoch11!==instruments11.epoch){
    q.copyExternalImageToTexture({source:instruments11.screen},{texture:dashScreen11},[640,400]);
    dashEpoch11=instruments11.epoch
   }
  if(mirrors){
   const r=rig11.frame,dx=-Math.cos(r.face),dy=-Math.sin(r.face),v=uniforms11.slice();
   if(ride10.motor)v.set([r.x+dx*1.09,r.y+dy*1.09,r.foot+1.261-r.slope,2.12,dx,dy,Math.cos(.051),Math.sin(.051)]);
   else v.set([r.x+dx*1.86,r.y+dy*1.86,r.foot+1.367-r.slope*1.86,2.525,dx,dy,Math.cos(.065),Math.sin(.065)]);
   v.set([608,192,climate10.clock,1],24);v.set([0,0,-2,0],40);q.writeBuffer(backU,0,v)
  }
  prev11={season:season11,site:spot6,cam:eye11,day,time:minutes7,cloud:climate10.cloud,quality:quality7};
  if(poseCount15)q.writeBuffer(bones15,0,poseRows15,0,poseCount15*256);
  if(carCount11)q.writeBuffer(wheels11,0,units11,0,carCount11*16);
  let dyn=actorsDraw7(true);
  if(dyn?.length)q.writeBuffer(moving,0,dyn);
  if($('trees').checked){
   forestList11();if(drawnGPU11!==floraEdition11){if(foliageFloats11)q.writeBuffer(flora,0,streamTrees11,0,foliageFloats11);drawnGPU11=floraEdition11}
  }
  const cmd=dev.createCommandEncoder();
  const maskPass=cmd.beginRenderPass({colorAttachments:[{view:contactView11,loadOp:'clear',storeOp:'store',clearValue:[0,0,0,0]}]});
  if(sheet11.n){
   q.writeBuffer(maskVbo11,0,sheet11.points,0,sheet11.n*12);
   maskPass.setPipeline(maskPipeline11);maskPass.setVertexBuffer(0,maskVbo11);maskPass.draw(4,sheet11.n)
  }
  maskPass.end();
  const attachment=view=>({view,loadOp:'clear',storeOp:'store',clearValue:[.34,.45,.52,1]});
  const skyKey=[x,y,z,climate10.cloud,quality7];
  if(skyKey.some((v,i)=>Math.abs(v-previousSky[i])>(i===3?.012:.045))&&(Math.abs(climate10.clock-lastSkyTick)>.09||!initialized||!Number.isFinite(last7)||quality7!==previousSky[4])){
   q.writeBuffer(skyU,0,new Float32Array([x,y,z,climate10.cloud,0,0,quality7,side11]));
   const cloudpass=cmd.beginRenderPass({colorAttachments:[attachment(dome11.createView())]});
   cloudpass.setPipeline(skyPass);cloudpass.setBindGroup(0,skyIn);cloudpass.draw(3);cloudpass.end();
   previousSky=skyKey;lastSkyTick=climate10.clock
  }
  draws=0;
  function pass7(sh,mirror=false){
   const traffic15=sh?trafficCast15:mirror?trafficRear15:trafficDraw11;
   const include11=volumeFilter11(mirror,sh,extent11,eye11[3]*h/w,w,h);
   const clip11=ultra11?2475:([1008,1408,1932][quality7]);
   const rp=cmd.beginRenderPass({colorAttachments:sh?[]:[attachment((mirror?rearColor:color).createView()),attachment((mirror?rearNormal:normals).createView())],depthStencilAttachment:{view:(sh?shadow7:mirror?rearZ:zbuf).createView(),depthClearValue:1,depthLoadOp:'clear',depthStoreOp:'store'}});
   rp.setBindGroup(0,mirror?guBack:gu);if(!sh)rp.setBindGroup(1,mirror?gtBack:gt);
   let last,kind;
   function mesh(v,part,n,off=0,count=1,base=0){
    const m=sources7.get(v),k=part===18?24:(part===5?6:m.stride)+(sh?10:0);
    if(k!==kind){kind=k;rp.setPipeline(pipes[k])}
    if(last!==v){
     rp.setVertexBuffer(0,cache(vp,m.a,B.VERTEX));
     if(m.i)rp.setIndexBuffer(cache(ip,m.i,B.INDEX),m.i.BYTES_PER_ELEMENT===2?'uint16':'uint32');last=v
    }
    if(part===5)rp.setVertexBuffer(1,flora,base*16);
    if(m.i)rp.drawIndexed(n,count,off,0,part===5?0:part);else rp.draw(n,count,off,part===5?0:part);draws++
   }
   function trees(){
    if(!$('trees').checked)return;
    for(const [j,base,count]of plantRanges11){
     if(sh&&j>=6&&j<=8)continue;
     const [v,n]=specimen11[canopyMesh11(j,sh)];mesh(v,5,n,0,count,base)
    }
   }
   // Coalesce only adjacent index spans with identical geometry and shader part.
   // No reordering across objects or material passes.
   let batchVAO=null,batchPart=0,batchStart=0,batchCount=0;
   function flushRanges(){
    if(batchCount)mesh(batchVAO,batchPart,batchCount,batchStart);
    batchCount=0
   }
   function range(v,part,n,off){
    if(batchCount&&batchVAO===v&&batchPart===part&&batchStart+batchCount===off){
     batchCount+=n;return
    }
    flushRanges();batchVAO=v;batchPart=part;batchStart=off;batchCount=n
   }
   const showB=$('showB').checked;
   const local=Number(rail8());
   if(!local&&$('showB').checked)for(let [x,y,r,off,n,far,mode,j]of streetTiles11){
    if(mode===4||mode===2&&fused||mode===3&&!fused||mode===1&&!walking)continue;
    if(streetVisible11(x,y,r,far)&&include11(x,y,r)){
     const tile=cityPool11.get(cityKey11[j]);if(tile)range(tile.vao,17,n,off)
    }
   }
   for(const [x,y,r,off,n]of FLIGHTS8.geo[local].ranges)if(local||visible(x,y,r)&&include11(x,y,r))range(meshes8[local],14,n,off);
   flushRanges();
   if(local){
    trees()
    if(!sh){rp.setPipeline(pipes[0]);rp.draw(3)}
    rp.end();return
   }
   if(showB){
    if(carCount11){
     rp.setPipeline(pipes[sh?18:8]);
     for(const [i,offset,n]of traffic15){
       if(clearUnits11.has(i))continue;
       const [vao,amount]=trafficMesh11[sh&&i<wheelInfo11.length&&i%3===0?i+1:i],m=sources7.get(vao);
       rp.setVertexBuffer(0,cache(vp,m.a,B.VERTEX));
       rp.setVertexBuffer(1,wheels11,offset*64);
       rp.setIndexBuffer(cache(ip,m.i,B.INDEX),'uint32');
       rp.drawIndexed(amount,n,0,0,0);draws++
     }
     last=kind=null
    }
    if(dyn?.length&&(!sh||quality7===2)){rp.setPipeline(pipes[sh?15:5]);rp.setVertexBuffer(0,moving);rp.draw(dyn.length/5,1,0,12);last=null;kind=null}
    for(const [a,b,r,off,n]of SIX.ranges){
     if(!include11(a,b,r)||!visible(a,b,r)||r<5&&Math.hypot(cx-a,cy-b)>[62,95,145][quality7])continue;
     if(!sh&&!mirror&&(a-cx)*Math.cos(heading)+(b-cy)*Math.sin(heading)<-r-9&&Math.abs(elev)<.36)continue;
     range(sixMesh,11,n,off)
    }
    flushRanges();
    if(fused&&visible(-97,-523,87))mesh(palaceMesh,10,fi.length);
    for(let [part,obj,n]of more)mesh(obj,part,n);
    for(let key of latest){let a=parts.get(key);if(a&&include11(...a.bounds))mesh(a.vao,4,a.n)}
    for(const [u,v,r,j,n]of lightTiles11)if(include11(u,v,r,clip11))range(walkHouse11,1,n,j)
   }
   if($('showR').checked){
    if(!sh)for(const [u,v,r,j,n]of pavementTiles11)if(include11(u,v,r,clip11))range(groundParts,3,n,j);
    for(let [a,b,off,num]of SURF.roads)if(visible(a,b,200)&&include11(a,b,205))range(groundParts,3,num,off)
   }
   flushRanges();trees();
   for(let [a,b,off,n]of tiles)if(include11(a,b,584,clip11))range(land,0,n,off/4);
   flushRanges();
   if(!sh){
    rp.setPipeline(pipes[0]);rp.draw(3);
    if(!local&&showB)for(const [x,y,r,off,n,far,,j]of glazedTiles14){
     if(!streetVisible11(x,y,r,far)||!include11(x,y,r))continue;
     const o=cityPool11.get(cityKey11[j]);if(o)mesh(o.vao,18,n,off)
    }
    for(const [i,offset,n]of traffic15)if(clearUnits11.has(i)){
     const [vao,amount]=trafficMesh11[i],m=sources7.get(vao);
     rp.setPipeline(pipes[23]);rp.setVertexBuffer(0,cache(vp,m.a,B.VERTEX));
     rp.setVertexBuffer(1,wheels11,offset*64);rp.setIndexBuffer(cache(ip,m.i,B.INDEX),'uint32');
     rp.drawIndexed(amount,n);draws++
    }
   }
   rp.end()
  }
  if(update||!initialized||live7&&quality7===2){pass7(true);initialized=true}
  if(mirrors)pass7(false,true);
  pass7(false);
  function fullScreen11(out,pipeline,group){
   const rp=cmd.beginRenderPass({colorAttachments:[attachment(out.createView())]});
   rp.setPipeline(pipeline);rp.setBindGroup(0,group);rp.draw(3);rp.end();draws++
  }
  fullScreen11(hist11[idx11],film,gpost[idx11]);
  if(quality7>0){
   fullScreen11(near11,bloom11,gb11[idx11]);fullScreen11(wide11,blur11,gd11);
  }
  fullScreen11(ctx.getCurrentTexture(),end11,ge11[idx11]);
  idx11=1-idx11;tick11++;
  q.submit([cmd.finish()])
 }
 return {draw:renderGPU7,drop,queue:q,info:()=>[adapter.info.vendor,adapter.info.architecture,draws,vp.size,ip.size]};
}

 boot7=buildGPU7;
 function additions(pass,include11){
 if(!pass)actorsDraw7();
 if(pass!==2)fleetGL11(false,pass===1);
 if(pass!==2&&$('showB').checked&&span<1900){
   G.uniform1i(loc.part,11);G.bindVertexArray(sixMesh);
   for(const [x,y,r,off,n] of SIX.ranges)if((!include11||include11(x,y,r))&&visible(x,y,r)&&!(r<5&&Math.hypot(cx-x,cy-y)>[62,95,145][quality7]&&walking))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
 }
  if(fused&&$('showB').checked&&span<2600&&visible(-97,-523,87)){
   G.uniform1i(loc.part,10);G.bindVertexArray(palaceMesh);G.drawElements(G.TRIANGLES,fi.length,G.UNSIGNED_INT,0)
  }
  if(pass!==2&&$('showR').checked){
   G.uniform1i(loc.part,3);G.bindVertexArray(groundParts);
   if(!pass){
    if(include11){
     for(const [x,y,r,off,n]of pavementTiles11)if(include11(x,y,r,2500))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
    }else G.drawElements(G.TRIANGLES,SURF.roads[0][2],G.UNSIGNED_INT,0)
   }
   if(span<1850)for(let [x,y,offset,num]of SURF.roads)if(visible(x,y,200)&&(!include11||include11(x,y,205)))G.drawElements(G.TRIANGLES,num,G.UNSIGNED_INT,offset*4);
  }
  if(historic&&office&&$('showB').checked){
   G.uniform1i(loc.part,6);G.bindVertexArray(office);G.drawArrays(G.TRIANGLES,0,older.length/4)
  }
  if(pass!==2&&$('trees').checked&&walking)renderGrovesGL11(pass);
  else if(pass!==2&&$('trees').checked&&span<2700){
   G.uniform1i(loc.part,5);G.bindBuffer(G.ARRAY_BUFFER,place);let prev=-1;
   for(let [x,y,offset,count,tall,radius7=184] of SURF.forest){
    if(!visible(x,y,radius7))continue;
    const dist=Math.hypot(cx-x,cy-y);
    const lod=walking?(dist<61&&quality7===2?2:dist<158&&quality7?1:0):(span<97&&quality7===2?2:span<310?1:0);
    const [tree,n]=canopy[lod];if(prev!==lod){G.bindVertexArray(tree);prev=lod}
    if(span>720)count=tall;
    if(!count)continue;
    G.vertexAttribPointer(2,4,G.FLOAT,false,16,offset*16);G.drawArraysInstanced(G.TRIANGLES,0,n,count);
   }
  }
  if(pass!==2&&$('showB').checked&&span<3000){
   for(let [part,mesh,n] of more){G.uniform1i(loc.part,part);G.bindVertexArray(mesh);G.drawArrays(G.TRIANGLES,0,n)}
  }
  if(latest.length){
    G.uniform1i(loc.part,4);
    for(let k of latest){
      const a=parts.get(k);if(!a||include11&&!include11(...a.bounds))continue;
      G.bindVertexArray(a.vao);G.drawElements(G.TRIANGLES,a.n,G.UNSIGNED_INT,0)
    }
  }
 }
 window.isResident11=()=>!busy.size&&!cityBusy11.size&&!queue.length&&!cityWork11.length;
 window.healthMap=()=>[latest.length,parts.size,busy.size+cityBusy11.size,queue.length+cityWork11.length,bad.size+cityBad11.size,G.getError()];

 function render(pass,pixX=0,pixY=0){
  const W=canvas.width,H=canvas.height;lighting7(W,H);
  let sx=span*Math.max(W/H,1),sy=span*Math.max(H/W,1),size=Math.max(105,Math.hypot(sx,sy/Math.sin(elev))*.67+45);
  if(walking)size=fly8.has(spot6)?Math.max(120,cz*2.15):free7()?54:90;
  G.uniform1i(loc.fused,+fused);G.uniform1i(loc.walking,+walking);G.uniform1f(G.getUniformLocation(P,'lens6'),rig11.zoom*((drive11.active||ride10.motor)&&!rig11.third?.815:spot6?SIX.poses[spot6][5]/18:1.58));G.uniform1i(loc.clay,+clay);
  // Mirror the WebGPU conservative visibility test only for perspective draws.
  // Picking still reads the full survey, as do the orthographic plans.
  const glLens11=rig11.zoom*((drive11.active||ride10.motor)&&!rig11.third?.815:spot6?SIX.poses[spot6][5]/18:1.58);
  const include11=walking&&pass!==2?volumeFilter11(false,pass===1,size,Math.max(glLens11,1.12*H/W),W,H):null;
  const co=Math.cos(heading),si=Math.sin(heading),a=Math.cos(elev),b=Math.sin(elev);
  G.uniform3f(loc.origin,cx,cy,cz);G.uniform2f(loc.scale,2/sx,2/sy);
  const basis12=[si,b*co,-a*co,-co,b*si,-a*si,0,a,b];
  G.uniformMatrix3fv(loc.view,false,basis12);
  G.uniform1f(loc.shadowSize,size);G.uniform1i(loc.pass,pass);
  G.uniform1f(loc.cutoff,cutoff);G.uniform1i(loc.historic,historic?1:0);G.uniform1i(loc.sel,active?-1:selected+1);G.uniform1i(loc.mode,$('layer').selectedIndex==1&&!shaded?0:$('layer').selectedIndex);G.uniform1i(loc.check,$('mark').checked?1:0);
  G.activeTexture(G.TEXTURE1);G.bindTexture(tex,pass==1?null:shadow);
  G.bindFramebuffer(fbo,pass==1?frame:pass==2?selectFrame:null);if(pass==1){G.enable(G.POLYGON_OFFSET_FILL);G.polygonOffset(2.,2.);}else G.disable(G.POLYGON_OFFSET_FILL);
  if(pass==1)G.viewport(0,0,quality7?2048:1024,quality7?2048:1024);else G.viewport(-pixX,-pixY,W,H);
  if(pass==2)G.clearColor(0,0,0,1);else if(walking)G.clearColor(.779,.84,.875,1);else G.clearColor(.829,.862,.826,1);
  G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT);
  if(!pass&&walking){G.bindVertexArray(null);G.depthMask(false);G.uniform1i(loc.part,13);G.drawArrays(G.TRIANGLES,0,3);G.depthMask(true)}
  if(pass!==2){
   const local=Number(rail8());
   if(!local&&$('showB').checked){
    G.uniform1i(loc.part,17);let bound=null;
    for(let [x,y,r,off,n,far,play,j]of streetTiles11)if(play!==4&&(play===3?fused:play===2?!fused:!play||walking)&&streetVisible11(x,y,r,far)&&(!include11||include11(x,y,r))){
     const o=cityPool11.get(cityKey11[j]);if(!o)continue;
     if(o.vao!==bound){G.bindVertexArray(o.vao);bound=o.vao}
     G.drawElements(G.TRIANGLES,n,o.small?G.UNSIGNED_SHORT:G.UNSIGNED_INT,off*(o.small?2:4))
    }
   }
   G.uniform1i(loc.part,14);G.bindVertexArray(meshes8[local]);
   for(const [x,y,r,off,n] of FLIGHTS8.geo[local].ranges)if(local||visible(x,y,r)&&(!include11||include11(x,y,r)))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
   if(local){
    last12=null;G.uniform4f(prevEye12,0,0,0,0);
    if($('trees').checked)renderGrovesGL11(pass);
    return
   }
  }
  G.uniform1i(loc.part,0);G.bindVertexArray(!walking&&$('slivers').checked?surveyLand11:land);
  let lim=size*1.8+1000;
  for(let [x,y,off,n] of tiles)if(Math.abs(cx-x)<lim&&Math.abs(cy-y)<lim&&(!include11||include11(x,y,584)))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off);
  if($('showB').checked){
    G.uniform1i(loc.part,1);const full=$('slivers').checked,street11=walking&&!historic&&pass!==2;
    G.bindVertexArray(street11?walkHouse11:full?(historic?current:houses):(historic?lightOld:lightHouses));
    if(street11){
     for(const [x,y,r,off,n]of lightTiles11)if(include11(x,y,r,ultra11?2650:2060))G.drawElements(G.TRIANGLES,n,G.UNSIGNED_INT,off*4);
    }else G.drawElements(G.TRIANGLES,full?(historic?clean.length:triangles.length):(historic?histIndex.length:mainIndex.length),G.UNSIGNED_INT,0);
  }
  additions(pass,include11);
  if(!pass&&walking&&!rail8()&&$('showB').checked&&glazedTiles14.length){
   let blending=false;
   for(const [x,y,r,off,n,far,,j]of glazedTiles14){
    if(!streetVisible11(x,y,r,far)||(include11&&!include11(x,y,r)))continue;
    const o=cityPool11.get(cityKey11[j]);if(!o)continue;
    if(!blending){
     G.enable(G.BLEND);G.blendFuncSeparate(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA,G.ZERO,G.ONE);
     G.depthMask(false);G.uniform1i(loc.part,18);blending=true
    }
    G.bindVertexArray(o.vao);G.drawElements(G.TRIANGLES,n,o.small?G.UNSIGNED_SHORT:G.UNSIGNED_INT,off*(o.small?2:4))
   }
   if(blending){G.depthMask(true);G.disable(G.BLEND)}
  }
  if(pass===0&&carCount11&&trafficDraw11.some(([i])=>clearUnits11.has(i))){
   G.enable(G.BLEND);G.blendFuncSeparate(G.SRC_ALPHA,G.ONE_MINUS_SRC_ALPHA,G.ZERO,G.ONE);
   G.depthMask(false);fleetGL11(true);G.depthMask(true);G.disable(G.BLEND)
  }
  if(!pass)streetHistory12(W,H,Math.max(glLens11,1.12*H/W),basis12)
 }
 draw=()=>{
   const restore=borrowMatch11();
   try{drawScene11()}finally{restore?.()}
 };
 function drawScene11(){
   let doGPU=!!(want7&&wg7&&walking&&!clay&&!historic&&!fail7);
   const changed=doGPU!==active7;active7=doGPU;
   if(changed){dirty=true;last12=null}
   if(!doGPU&&(!last12||quality7!==2||!walking||climate10.wet<=.06||rail8()||historic||clay||
     canvas.width!==frameWidth12||Math.ceil(canvas.height*.63)!==frameHeight12||
     Math.hypot(last12.x-cx,last12.y-cy,last12.z-cz)>1.85||last12.fused!==fused)){
    last12=null;G.uniform4f(prevEye12,0,0,0,0)
   }
   const old11=beginCamera11();
   try{
   updateReach11();
   if(dirty)refresh();
   instrumentUpdate11();fleetBuild11();buildSheet11();
   if(doGPU){
    try{wg7.draw(dirty)}catch(e){failGPU7(e);doGPU=active7=false;dirty=true}
   }
   if(!doGPU){
    if((drive11.active&&!drive11.visible||ride10.bike)&&instrumentEpochGL11!==instruments11.epoch){
     G.activeTexture(G.TEXTURE8);G.bindTexture(tex,consoleGL11);
     G.texSubImage2D(tex,0,0,0,G.RGBA,G.UNSIGNED_BYTE,instruments11.screen);
     instrumentEpochGL11=instruments11.epoch;G.activeTexture(G.TEXTURE0)
    }
    maskPassGL11();if(dirty)render(1);render(0)}
   }finally{endCamera11(old11)}
   dirty=false;$('wg7').hidden=!doGPU;
   let label=doGPU?'WebGPU':load7?'载入中':want7?'GPU 待用':'WebGL';
   if($('backend7').textContent!==label){$('backend7').textContent=label;$('backend7').classList.toggle('on',doGPU)}
   frames7++;if(match11.capturing)return;
   if(!walking)ink();labels();
   $('needle').style.transform='rotate('+(heading/rad)+'deg)';
   $('here').textContent='视心海拔 '+(ground(cx,cy)+63).toFixed(1)+' m　·　视宽 '+(span*Math.max(canvas.width/canvas.height,1)).toFixed(0)+' m';
 };
 pick=(x,y)=>{
  let a=new Uint8Array(4),r=canvas.getBoundingClientRect();
  const u=clamp(Math.floor((x-r.left)*canvas.width/r.width),0,canvas.width-1),v=clamp(canvas.height-1-Math.floor((y-r.top)*canvas.height/r.height),0,canvas.height-1);
  // Single-sample ID buffer avoids mixed identifiers on antialiased edges.
  render(2,u,v);G.readPixels(0,0,1,1,G.RGBA,G.UNSIGNED_BYTE,a);G.bindFramebuffer(fbo,null);
  const i=a[0]+a[1]*256-1;
  if(i===65000)return view5("air");if(i>=0&&i<B.length)select(i,false);else redraw();
 };
 ready=true;
}

function applySatellite(uri){
 const im=new Image();im.onload=()=>{
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,sat);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  shaded=true;redraw();msg('Sentinel-2 影像 · 2022-10-19，10 米像元。');
 };im.onerror=satError;im.src=uri;
}
function satError(){msg('影像读取失败，已切回地表图。');$('layer').selectedIndex=0;satLoading=false;redraw()}
$('layer').onchange=()=>{
 if($('layer').selectedIndex==1&&!shaded&&!satLoading){
  const s=document.createElement('script');s.src='data/v3/sat.js';s.onerror=satError;document.body.append(s);satLoading=true;
  msg('读取本地卫星影像…');
 }else msg('楼号、地名或所选坐标系的经纬度。');
 redraw();
};
function select(i,go=true){pin9=null;
 openBuilding(i);selected=i;const r=B[i];
 $('zone').textContent='原图建筑　·　'+r[2];$('name').textContent=r[1]||'未标注建筑面';
 $('code').textContent=r[0];$('coords').textContent=coords9(r[4],r[5]);
 $('flags').replaceChildren();
 for(let s of [r[11],...r[12]]){
  let k=document.createElement('span');k.textContent=s;if(s!==r[11])k.className='warn';$('flags').append(k);
 }
 $('info').replaceChildren();
 const ht=({G:'GBA',C:'CMAB'})[r[8]]||'推估';
 const rows=[['主图源编号',r[3]],['图源面面积',r[9].toFixed(1)+' m²'],['资料楼高 · '+ht,r[7].toFixed(2)+' m'],['代表点海拔',r[6].toFixed(2)+' m'],['墙脚地势',r[10].map(x=>x.toFixed(1)).join(' – ')+' m'],['沿墙高差',(r[10][1]-r[10][0]).toFixed(2)+' m'],['01 接边差',r[14]?r[13].toFixed(3)+' m':'无裁让'],['06 实体立面',DETAIL[0][r[0]]?DETAIL[0][r[0]]+' 面':'未生成'],['01 立面细化',r[19]?r[19]+' 面':'未细化']];
 const extra10=FRONT10.sources[r[0]];
 if(extra10)rows.unshift(['沿街立面',extra10.join(' · ')]);
 const clash=MAP9.conflicts[r[0]];
 if(MAP9.roadMask[r[0]])rows.unshift(['疑似占道',Math.round(100*MAP9.roadMask[r[0]])+'% 与估计路面重合，已调出原面']);
 if(clash)rows.unshift(['路网待核',clash.map(([id,m])=>'OSM '+id+' 相交 '+m+' m').join('、')]);
 if(r[0]==='HL-611A1FEA9'||r[0]==='HL-38BF7D0C2'){$('name').textContent='储罐 · OSM';rows.unshift(['用途来源','OSM man_made=storage_tank'])}
 const [primary,side,pane,edge]=REGISTER[r[0]];
 rows.splice(1,0,['08 模型细节',primary+side?(primary+side)+' 处立面':edge?'附房檐下收边':'仅保留楼体，待核']);
 if(side)rows.splice(2,0,['新增侧墙',side+' 处，推演 '+pane+' 扇窗']);
 if(edge)rows.splice(2,0,['檐口推演',edge+' 段']);
 for(let [a,b] of rows){let k=document.createElement('dt'),n=document.createElement('dd');k.textContent=a;n.textContent=b;$('info').append(k,n)}
 $('section').href=$('back').href='../v3/地形对位.html#'+r[0];
 hash(r[0]);
 if(go){
  cx=r[4];cy=r[5];cz=r[6]-63+r[7]*.36;
  span=clamp(Math.max(2.95*r[18],3.6*r[7]),86,1500);$('showB').checked=true;
 }
 redraw(go);
}
function step(d){let i=list.indexOf(B[selected]);select(ids.get(list[(i<0?0:i+d+list.length)%list.length][0]))}
$('filter').onchange=()=>{
 list=B.filter(filters[$('filter').selectedIndex]);msg(list.length.toLocaleString()+' 条记录，可按 ← → 切换');
 $('mark').checked=[1,2,3,4].includes($('filter').selectedIndex);
 select(ids.get(list[0][0]));
};
$('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
$('search').onsubmit=e=>{
 e.preventDefault();let q=$('q').value.trim().toUpperCase(),p=$('result');p.replaceChildren();
 if(!q)return;
 if(q==='公园'||q==='OSM:655952446'){locate9(-1473.43,1606.79,'OSM 公园范围中心');return}
 const pois=POI.filter(o=>[o.name,...(o.aliases||[])].join(' ').toUpperCase().includes(q));
 if(pois.length){
  const exact=pois.find(o=>[o.name,...(o.aliases||[])].some(t=>t.toUpperCase()===q));
  if(exact){visit(exact);return}
  if(pois.length===1){visit(pois[0]);return}
  for(const o of pois.slice(0,28)){let el=document.createElement('button');el.textContent=o.name;el.onclick=()=>visit(o);p.append(el)}
  msg('找到 '+pois.length+' 处地名');return;
 }
 const xy=q.split(/[\s,，]+/).map(Number);
 let matches=[];
 if(xy.length===2&&xy.every(Number.isFinite)){
   if(xy[0]<50&&xy[1]>90)xy.reverse();
   const ll=crs9.value==='gcj'?GeoD9.gcjToWgs(...xy):xy;
   const [x,y]=xy9(...ll);locate9(x,y,crs9.value==='gcj'?'GCJ-02 → WGS84':'WGS84');return
 }else{
  const opts=MAP9.sites.filter(r=>r[0].toUpperCase().includes(q));
  if(opts.length){
   for(let [name,typ,id,x,y]of opts){
    let el=document.createElement('button');el.textContent=name+' · OSM '+id;el.onclick=()=>locate9(x,y,name);p.append(el)
   }
   msg('OSM 地名点 · '+opts.length+' 处');return
  }
  matches=B.filter(r=>r.slice(0,4).join(' ').toUpperCase().includes(q));
  msg(matches.length?'找到 '+matches.length+' 条记录'+(matches.length>30?'，显示前 30 条。':'。'):'未找到楼号、地名或坐标。');
 }
 function go(r){p.replaceChildren();list=B;$('filter').selectedIndex=0;select(ids.get(r[0]))}
 if(matches.length==1)return go(matches[0]);
 for(const r of matches.slice(0,30)){
   const b=document.createElement('button');b.type='button';b.textContent=(r[1]||r[2])+'　'+r[0];b.onclick=()=>go(r);p.append(b)
 }
};
function zoom(f){if(span*f>50)normalView();span=clamp(span*f,16,32000);redraw(true)}
function reset(){visit(POI[0])}
$('reset').onclick=reset;
$('town').onclick=()=>{
 normalView();cx=1500;cy=5525;cz=85;heading=0;elev=PI/2;span=1.055*Math.max(23400*Math.min(1,canvas.width/canvas.height),17750*Math.min(1,canvas.height/canvas.width));redraw(true);
};
$('market').onclick=()=>{reset();span=1530;heading=.12};
$('top').onclick=()=>{normalView();elev=elev>1.56?39*rad:PI/2;heading=0;redraw(true)};
$('north').onclick=()=>{normalView();heading=0;redraw(true)};
$('pan').onclick=()=>{$('pan').classList.toggle('on',pan=!pan)};
$('plus').onclick=()=>zoom(.63);$('minus').onclick=()=>zoom(1/.63);$('focus').onclick=()=>active?visit(active):select(selected);
$('fold').onclick=()=>{$('fold').textContent=document.body.classList.toggle('large')?'查看详情':'展开视图'};
for(let n of ['showR','showB','mark','trees','detail','tags','vintage','slivers'])$(n).onchange=()=>redraw(true);
const fingers=new Map();
canvas.oncontextmenu=e=>e.preventDefault();
function pinch(){const [a,b]=fingers.values();return a&&b?Math.hypot(a.x-b.x,a.y-b.y):0}
canvas.onpointerdown=e=>{
 canvas.setPointerCapture(e.pointerId);
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,move:e.button>0||pan||e.shiftKey,delta:e.button>0?6:0});
 if(fingers.size>1)fingers.forEach(f=>f.delta=10);
};
canvas.onpointermove=e=>{
 let f=fingers.get(e.pointerId);if(!f||!ready)return;
 const dx=e.clientX-f.x,dy=e.clientY-f.y,len=pinch();
 f.delta+=Math.hypot(dx,dy);f.x=e.clientX;f.y=e.clientY;
 if(fingers.size>1){if(len>2&&pinch()>2){if(walking)zoomView11(len/pinch());else zoom(len/pinch())}return}
 if(walking){turnCamera11(dx,dy);return}normalView();if(f.move){
  const q=span/Math.min(canvas.clientWidth,canvas.clientHeight);
  cx=clamp(cx+q*(-dx*Math.sin(heading)+dy*Math.cos(heading)/Math.sin(elev)),-10200,13200);
  cy=clamp(cy+q*(dx*Math.cos(heading)+dy*Math.sin(heading)/Math.sin(elev)),-3350,14400);
  cz=ground(cx,cy);
 }else{
  heading+=dx*.007;elev=clamp(elev+dy*.006,.235,PI/2);
 }
 redraw(true);
};
canvas.onpointerup=e=>{
 const f=fingers.get(e.pointerId);
 if(ready&&f&&f.delta<5){
  if(!walking)pick(e.clientX,e.clientY);
  else if(!f.move&&ride10.bike&&!ride10.motor&&!rig11.third)tapCycle13(e.clientX,e.clientY)
 }
 fingers.delete(e.pointerId);
};
canvas.onpointercancel=e=>fingers.delete(e.pointerId);
canvas.addEventListener('wheel',e=>{e.preventDefault();if(walking)return zoomView11(Math.exp(clamp(e.deltaY,-250,250)*.00134));zoom(Math.exp(clamp(e.deltaY,-250,250)*.0016))},{passive:false});
window.onkeydown=e=>{if($('detail7').open)return;if(e.key==='Escape'&&document.body.classList.contains('frame7'))return toggleFrame7();
 if(['INPUT','SELECT'].includes(e.target.tagName))return;
 if($('cinema').open||$('immersive').open)return;if(walking&&!$('archive').open){if(e.key==='Escape')return spot6?backToMap7():view5('air');let k=e.key.toLowerCase();if('wasd'.includes(k)){e.preventDefault();if(!keys5.size)requestAnimationFrame(go5);keys5.add(k);return}}
 if(e.key==='Escape'){$('settings').open=false;$('archive').close();return}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}
};
window.onhashchange=route;
function resize(){
 if(optics11.capturing)return;
 const f=ultra11?Math.min(Math.max(1.27,(devicePixelRatio||1)*1.115),2.1,4096/Math.max(canvas.clientWidth,canvas.clientHeight)):Math.min(devicePixelRatio||1,1.65,2300/Math.max(canvas.clientWidth,canvas.clientHeight))*[.62,.83,1][quality7];
 const q=f*budget11.res;
 const w=Math.max(1,Math.floor(canvas.clientWidth*q)),h=Math.max(1,Math.floor(canvas.clientHeight*q));
 if(canvas.width!==w)canvas.width=w;
 if(canvas.height!==h)canvas.height=h;
 redraw(true);
}
new ResizeObserver(resize).observe(canvas);
for(const [zone,id] of DETAIL[1])$('village').add(new Option(zone,id));
$('village').onchange=()=>{
 const id=$('village').value;if(!id)return;
 $('filter').selectedIndex=0;list=B;
 select(ids.get(id));span=690;heading=.54;elev=.746;redraw(true);
 msg('片区取景点取自聚落中的建筑面，不代表村委会位置。');
 $('village').value='';
};

// Start linking while image decoding and typed array inflation run.
function prepareProgram11(g){
 const parallel=g.getExtension('KHR_parallel_shader_compile'),program=g.createProgram();
 const shaders=[];
 for(const [type,source] of [[g.VERTEX_SHADER,vert],[g.FRAGMENT_SHADER,frag]]){
  const s=g.createShader(type);g.shaderSource(s,source);g.compileShader(s);
  g.attachShader(program,s);shaders.push(s)
 }
 g.linkProgram(program);g.flush();
 return async function(){
  if(parallel){
   // Avoid a driver round-trip on each shader before linking the program.
   while(!g.isContextLost()&&!g.getProgramParameter(program,parallel.COMPLETION_STATUS_KHR)){
    await new Promise(done=>setTimeout(done,16))
   }
  }
  const ok=g.getProgramParameter(program,g.LINK_STATUS);
  const details=ok?'':shaders.map(s=>g.getShaderInfoLog(s)).join(' ')+' '+g.getProgramInfoLog(program);
  for(const shader of shaders){g.detachShader(program,shader);g.deleteShader(shader)}
  if(!ok)throw Error(details);
  return program
 }
}
async function main(){
 if(!gl)throw Error('WebGL 2 unavailable');
 const program11=prepareProgram11(gl);
 const faces15=MHStreet15.image=new Image();
 faces15.src='data:image/webp;base64,'+MHStreet15.faces;MHStreet15.faces='';
 const gait15=Promise.all([faces15.decode(),...MHStreet15.motion.map(async m=>{
  [m.poses,m.colors]=await Promise.all([unpack(m.poses,Int16Array),unpack(m.colors,Uint16Array)])
 })]);
 loadBox.textContent='正在展开地形、建筑与植被…';
 let open=location.hash;const cover=new Image();cover.src=SURF.land;await cover.decode();const art=new Image();art.src=ART_SRC;await art.decode();
 const skin=await Promise.all(TILES7.map(async src=>{let i=new Image();i.src=src;await i.decode();return i}));
 TILES7.length=0;
 const data=await Promise.all([unpack(FIELD.ground,Float32Array),unpack(FIELD.houses,Float32Array),unpack(FIELD.index,Uint32Array),unpack(FIELD.roads,Float32Array),land9(cover),unpack(SURF.palette,Uint8Array),unpack(SURF.frag,Float32Array),unpack(SURF.index,Uint32Array),unpack(SURF.veg,Float32Array),unpack(OLD.data,Float32Array),Promise.all(EXTRA.map(p=>unpack(p.data,Float32Array))) ,unpack(TOWN.v,Float32Array),unpack(TOWN.f,Uint32Array),unpack(SIX.v,Float32Array),unpack(SIX.f,Uint32Array)]);
 const extra8=await Promise.all(FLIGHTS8.geo.map(async e=>[await unpack(e.v,Float32Array),await unpack(e.f,Uint32Array)]));
 // Ground contact is loaded at startup. Rendering meshes arrive on demand.
 for(const layer of [DISTRICT11,...DISTRICT11.epochs]){
  layer.tops=[];layer.survey=await unpack(layer.walkTriangles,Float64Array);delete layer.walkTriangles
 }
 const district=null;
 FLIGHTS8.geo[0].ranges=FLIGHTS8.geo[0].ranges.filter(r=>!DISTRICT11.disabled.includes(r[3]));
 // School elevations were remodelled on the original cadastral outlines, including their returns.
 SIX.ranges=SIX.ranges.filter(r=>(r[3]<57060||r[3]>=244848)&&r[3]!==264180&&r[3]!==2547642);
 // The six-bay shop return is one entire legacy mesh, including its solid
 // green placard. Leave V7 as the fallback when the arcade pack is absent.
 if(DISTRICT11.ranges.some(r=>r[6]===4&&Math.abs(r[0]+307)<2&&Math.abs(r[1]+498)<2)){
  SIX.ranges=SIX.ranges.filter(([x,y,,off,n])=>!(off===3474546&&n===4320&&Math.abs(x+306.148)<.02&&Math.abs(y+498.256)<.02));
  // Keep the marking at the end of the parking aisle. Vacate the car and its
  // matching collision box together, leaving the pharmacy threshold accessible.
  const atDoor14=SIX.ranges.find(r=>r[3]===3349854&&r[4]===7734);
  if(atDoor14)atDoor14[4]=30;
 }
 const [weights,seeds,horizon]=await Promise.all([unpack(HABITAT11.coeff,Uint8Array),unpack(HABITAT11.seeds,Int16Array),unpack(HORIZON11.sky,Uint8Array)]);
 HORIZON11.sky=horizon;
 HABITAT11.coeff=weights;HABITAT11.seeds=seeds;
 const forest=await Promise.all(FOREST11.map(async m=>{
  const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,m.bits===4?Uint32Array:Uint16Array)]);
  const a=new Float32Array(v.length);for(let j=0;j<v.length;j++)a[j]=v[j]/23800;
  m.v=m.i='';return [a,i instanceof Uint32Array?i:new Uint32Array(i)]
 }));
 if(PEOPLE11.colors.length!==100||MHRide13.colors.length>156)throw Error('骑行材质表版本不匹配');
 PEOPLE11.colors.push(...MHRide13.colors);
 PEOPLE11.units.push(...MHRide13.units,...MHStreet15.units,...FLEET11.glass);
 await gait15;
 // One mip chain for the supplied faces and fictional local number plates.
 const atlas15=document.createElement('canvas');atlas15.width=1254;atlas15.height=1942;
 const ctx15=atlas15.getContext('2d',{alpha:false});ctx15.drawImage(faces15,0,0);
 for(let i=0;i<32;i++){
  const g=ctx15,ev=i>=24,code=ev?'D'+String(17548+9723*(i-24)):('K7P3X96W25ESU8TRJN3G55LF'[i]+String(1007+(3517*i)%8691));
  g.save();g.translate(i%4*313,1254+(i>>2)*86);g.fillStyle=ev?'#89dc96':'#174898';g.fillRect(0,0,313,86);
  if(ev){const v=g.createLinearGradient(0,0,0,86);v.addColorStop(0,'#e2f0e6');v.addColorStop(1,'#73d482');g.fillStyle=v;g.fillRect(0,0,313,86)}
  g.fillStyle=g.strokeStyle=ev?'#142f29':'#eff5ec';g.lineWidth=2.6;g.strokeRect(5,5,303,76);
  g.textAlign='center';g.textBaseline='middle';g.font='700 65px "Microsoft YaHei", sans-serif';
  g.fillText('湘',30,44,38);g.fillText('C',69,44,34);g.beginPath();g.arc(96,42,5.5,0,Math.PI*2);g.fill();
  for(let n=0;n<code.length;n++)g.fillText(code[n],106+194*(n+.5)/code.length,44,ev?27:32);
  g.restore()
 }
 MHStreet15.image=atlas15;
 const vehicles=await Promise.all([...FLEET11.units,...PEOPLE11.units].map(async m=>{
   if(m.alias!=null)return null;
   if(m.skin!==undefined){
    const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,Uint16Array)]);
    m.v=m.i='';
    const meta=new Int32Array(v.buffer,v.byteOffset,v.byteLength/4),a=new Float32Array(m.verts*8);
    for(let j=0;j<m.verts;j++){
     const q=j*8,b=j*10;
     a[q]=v[b]/14000;a[q+1]=v[b+1]/14000;a[q+2]=v[b+2]/14000;
     a[q+3]=meta[j*5+3];a[q+4]=meta[j*5+4];
     a[q+5]=v[b+3]/30000;a[q+6]=v[b+4]/30000;a[q+7]=v[b+5]/30000
    }
    return [a,new Uint32Array(i)]
   }
   const [v,i]=await Promise.all([unpack(m.v,Int16Array),unpack(m.i,Uint32Array)]);
   m.v=m.i='';const a=new Float32Array(v.length),metric=m.scale||8000;
   for(let j=0;j<v.length;j+=8){
    a[j]=v[j]/metric;a[j+1]=v[j+1]/metric;a[j+2]=v[j+2]/metric;
    a[j+3]=v[j+6];a[j+4]=v[j+7];a[j+5]=v[j+3]/30000;a[j+6]=v[j+4]/30000;a[j+7]=v[j+5]/30000;
   }
   if(m.flex)for(const [k,delta]of m.flex)a[k*8+4]=delta;
   return [a,i]
 }));
 for(const [j,m] of FLEET11.units.entries())if(m.alias!=null)vehicles[j]=vehicles[m.alias];
 loadBox.textContent='正在准备街景与光照…';
 const leaf=await unpack(LEAVES7,Float32Array);
 init(...data,art,skin,leaf,extra8,forest,vehicles,district,await program11());
 for(let o of FLIGHTS8.geo){o.v=o.f=''}
 for(const [obj,names] of [[FIELD,['ground','houses','index','roads']],[SIX,['v','f']],[TOWN,['v','f']],[SURF,['frag','index','veg','palette']]])for(const name of names)if(typeof obj[name]==='string')obj[name]='';resize();setup();route();
 if(typeof WALKABLE11!=='undefined'&&linksFresh11){bakedWalk11=await unpack(WALKABLE11.mask,Uint8Array);WALKABLE11.mask=''}
 populate7();setupDeck11();
 const force=new URLSearchParams(location.search).get('gpu');
 if(force==='1')await switch7();
 loadBox.hidden=true;draw();requestAnimationFrame(animate7);
 // Default to an immediately playable first frame. Compile the preferred
 // renderer in the background without holding up the start button.
 if(!force&&navigator.gpu&&(navigator.deviceMemory||8)>=8&&!wg7&&!want7)void switch7();
}

let active=null,last=POI[0],cutoff=20000;
function normalView(){if(walking)reset10();spot6=null;if(walking){walking=false;span=92;elev=.55;mode5=fused?"air":"now";ui5()}cutoff=20000;$('sectionLabel').hidden=true}
// Offline vectors in Blender metres. Rasterize land use once onto the 10 m base.
function land9(image){
 const cv=document.createElement('canvas');cv.width=image.width;cv.height=image.height;
 const c=cv.getContext('2d');c.drawImage(image,0,0);
 const colors={wood:'#405f40',forest:'#486747',farmland:'#b7a96a',residential:'#bbaa93',industrial:'#968b7c',grassland:'#98aa66',scrub:'#789158',wetland:'#648d7c',bare_rock:'#948270',farmyard:'#b6a380',meadow:'#a1ae75',park:'#59814d',water:'#437670'};
 for(const [kind,,,,,,rings]of [...MAP9.land,...MAP9.water,...MAP9.extra]){
   if(!colors[kind])continue;
   c.fillStyle=colors[kind];c.globalAlpha=kind==='water'||kind==='park'?.87:.57;
   c.beginPath();
   for(const ring of rings){
    for(let i=0;i<ring.length;i++){
     const [x,y]=ring[i],a=(14405-y)/10,b=(10205+x)/10;
     if(i)c.lineTo(a,b);else c.moveTo(a,b)
    }
    c.closePath()
   }
   c.fill('evenodd')
 }
 return cv
}
for(let id of Object.keys(MAP9.roadMask))SLIVERS.add(id);
const geoRings9=new Map(),geoIssues9=[],crs9=$('crs9');
let pin9=null,clipped9=0;
for(let i=0;i<BOUNDS7.length;i++){
 const ring=BOUNDS7[i],id=KEYS9[i];geoRings9.set(id,ring);
 if(SLIVERS.has(id))ring.optional9=true
}
for(let id of Object.keys(MAP9.conflicts))if(ids.has(id))geoIssues9.push(B[ids.get(id)]);
const ll9=(x,y)=>[112.857-(y+727.6)/98386.374,27.973+(x-629.21)/110819.015];
const xy9=(lng,lat)=>[(lat-27.973)*110819.015+629.21,-727.6-(lng-112.857)*98386.374];
function coords9(x,y){
 let ll=ll9(x,y);
 if(crs9.value==='gcj')ll=GeoD9.wgsToGcj(...ll);
 return (crs9.value==='gcj'?'GCJ-02':'WGS84')+'  '+ll.map(v=>v.toFixed(6)).join(', ')
}
function boundaryDistance9(x,y,rings){
 let inside=false,d=Infinity;
 for(const ring of rings)for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  let [a,b]=ring[i],[c,d1]=ring[j],u=c-a,v=d1-b;
  let t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v||1),0,1);
  d=Math.min(d,(x-a-t*u)**2+(y-b-t*v)**2);
  if((b>y)!==(d1>y)&&x<a+(y-b)*u/v)inside=!inside
 }
 return inside?0:Math.sqrt(d)
}
function nearest9(x,y,num,walk=false){
 // r[18] is a display extent only. Use an exact lower bound for pruning.
 const top=[];
 for(let r of B){
  let rings=geoRings9.get(r[0]);if(!rings||walk&&rings.optional9&&!$('slivers').checked)continue;
  let d=top.length<num?Infinity:top[num-1].d;
  if(Math.abs(x-r[4])>d+EXT9.get(r[0])||Math.abs(y-r[5])>d+EXT9.get(r[0]))continue;
  const distance=boundaryDistance9(x,y,rings);
  if(top.length<num||distance<d){
   top.push({r,d:distance});top.sort((a,b)=>a.d-b.d);top.length=Math.min(top.length,num)
  }
 }
 return top
}
const EXT9=new Map();
for(const r of B){
 const ring=geoRings9.get(r[0])?.[0];if(!ring)continue;
 let d=0;for(const [x,y]of ring)d=Math.max(d,Math.abs(x-r[4]),Math.abs(y-r[5]));
 EXT9.set(r[0],d+.01)
}
function plan9(x,y,width=230){
 stopFly8();normalView();$('vintage').checked=false;
 cx=x;cy=y;cz=ground(x,y);heading=0;elev=PI/2;span=width;
 $('check9').checked=true;$('settings').open=false;
 $('showR').checked=true;redraw(true)
}
function locate9(x,y,label){
 if(x< -10200||x>13200||y< -3350||y>14400){msg('超出地图范围，请核对坐标系与数值。');return}
 pin9=[x,y];plan9(x,y);
 const near=nearest9(x,y,5);
 msg(label+' · '+(near[0].d<.001?'落在建筑面内':'距最近轮廓 '+near[0].d.toFixed(1)+' m'));
 const p=$('result');p.replaceChildren();
 for(const {r,d}of near){
  let el=document.createElement('button');el.type='button';
  el.textContent=(r[1]||r[0])+' · '+d.toFixed(1)+' m';
  el.onclick=()=>{p.replaceChildren();select(ids.get(r[0]));pin9=[x,y];redraw()};
  p.append(el)
 }
}
function clearResults9(){$('result').replaceChildren();$('q').value='';msg('')}
function gotoCheck9(){
 const [x,y]=rail8()?[-336,-526]:[cx,cy];
 plan9(x,y,walking?275:clamp(span,155,1400))
}
$('plan9').onclick=()=>{if(!walking&&$('check9').checked){$('check9').checked=false;pin9=null;redraw()}else gotoCheck9()};
$('check9').onchange=()=>{if($('check9').checked)gotoCheck9();else {pin9=null;redraw()}};
crs9.onchange=()=>{if(!walking)redraw();if(!active&&B[selected])$('coords').textContent=coords9(B[selected][4],B[selected][5]);msg('已选择 '+crs9.selectedOptions[0].textContent+'，可输入经纬度后搜索。')};
$('step9').onclick=()=>{
 clearResults9();const i=geoIssues9.indexOf(B[selected]);
 let r=i<0?geoIssues9.reduce((a,b)=>Math.hypot(b[4]-cx,b[5]-cy)<Math.hypot(a[4]-cx,a[5]-cy)?b:a):geoIssues9[(i+1)%geoIssues9.length];
 select(ids.get(r[0]));plan9(r[4],r[5],Math.max(125,3*r[18]))
};
$('end9').onclick=()=>{$('check9').checked=false;pin9=null;redraw()};
function render9(px,w,h,scale){
 const on=$('check9').checked&&!walking;
 document.body.classList.toggle('verify9',on);$('status9').hidden=!on;$('plan9').classList.toggle('enabled',on);
 $('plan9').textContent=on?'退出核对':'地图核对';
 if(!on)return;
 const [gx,gy]=pin9||[cx,cy];$('read9').textContent=coords9(gx,gy)+'　·　'+(ground(gx,gy)+63).toFixed(1)+' m';
 const range=Math.hypot(w,h)/scale*.62/Math.max(.16,Math.sin(elev))+120;
 ctx.save();ctx.setLineDash([]);ctx.lineJoin='round';
 function path(rings,close=true){
  ctx.beginPath();
  for(let ring of rings){
   let start=true;
   for(let [x,y]of ring){
    const q=px(x,y,ground(x,y));if(start)ctx.moveTo(...q);else ctx.lineTo(...q);start=false
   }
   if(close)ctx.closePath()
  }
 }
 function stroke(style,width){ctx.strokeStyle=style;ctx.lineWidth=width;ctx.stroke()}
 const colors={water:'#65dcff',waterway:'#65dcff',highway:'#ffe89e',railway:'#fcab63',building:'#53ffe5'};
 for(const data of [MAP9.water,MAP9.roads,MAP9.osm,MAP9.extra])for(const [kind,id,x,y,X,Y,rings]of data){
  if(x>cx+range||y>cy+range||X<cx-range||Y<cy-range)continue;
  path(rings,data!==MAP9.roads);
  if(data===MAP9.roads){stroke('#483527ad',span<2800?3.8:1.9);if(kind==='railway')ctx.setLineDash([6,4])}
  stroke(colors[kind]||'#B6FF9D',span<2800?1.9:.9);ctx.setLineDash([]);
 }
 for(const r of geoIssues9){
  if(Math.abs(r[4]-cx)>range||Math.abs(r[5]-cy)>range)continue;
  path(geoRings9.get(r[0]));ctx.fillStyle='#ec304659';ctx.fill('evenodd');stroke('#ff4d5c',1.7)
 }
 if(!pin9&&active===null&&B[selected]&&Math.hypot(cx-B[selected][4],cy-B[selected][5])<1){
  const rings=geoRings9.get(B[selected][0]);if(rings){path(rings);stroke('#fff',2)}
 }
 const target=pin9?px(...pin9,ground(...pin9)):[w/2,h/2];
 ctx.translate(...target);ctx.beginPath();ctx.arc(0,0,7,0,PI*2);
 for(let t=0;t<4;t++){ctx.moveTo(0,4);ctx.lineTo(0,14);ctx.rotate(PI/2)}
 stroke('#183028',4);stroke('#fff',1.8);ctx.restore()
}

const byKey=new Map(POI.map(o=>[o.key,o]));

function hash(s){if(location.hash!=='#'+s)location.hash=s}
const mainSites=['mine','court','hospital','office','school','middle','hongqi','yuejin','guosha','baichong','tower','square'];
const thin={'court':'文化宫街区','middle':'湘锰中学','office':'矿办大楼 · 待考'};
const svgPaths={
 mine:'M2 18l7-12 4 6 3-4 6 10z M13 12l-3 6',
 court:'M12 11C-1 5 13 -3 13 8C19 -2 27 14 15 12C27 18 10 26 12 15C3 25 -3 8 9 12ZM12 10v4',
 hospital:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
 school:'M1 9l11-6 11 6-11 6zM6 12v6l6 3 6-3v-6M22 10v7',
 office:'M2 21h20M4 18V8l8-5 8 5v10M7 10h10M8 13v5m4-5v5m4-5v5',
 house:'M2 11l10-8 10 8m-17-2v12h14V9M10 21v-7h4v7'};
function setup(){
 for(let k of mainSites){
   const o=byKey.get(k),btn=document.createElement('button');btn.id='go-'+k;btn.type='button';
   btn.innerHTML='<span class="ico"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+(svgPaths[k]||svgPaths[k==='middle'?'school':'house'])+'"/></svg></span>';
   btn.append(thin[k]||o.name);btn.onclick=()=>k==='court'?view5('air'):visit(o);$('book').append(btn);
 }
 $('return').onclick=()=>visit(last);
 $('today').onclick=()=>{$('vintage').checked=false;redraw(true)};
 $('past').onclick=()=>{$('vintage').checked=true;redraw(true)};
 $('q').addEventListener('input',()=>{$('result').replaceChildren();msg('')});
 $('archive').onclick=e=>{if(e.target===$('archive'))$('archive').close()};
}
const isOld=()=>$('vintage').checked;
function route(){
 let k=decodeURIComponent(location.hash.slice(1));
 if(active?.key===k||(!active&&k&&k===B[selected][0]&&$('building').hidden===false))return;
 if(ids.has(k.toUpperCase())){select(ids.get(k.toUpperCase()));return}
 if(k.startsWith('land-')){
  let [x,y,a]=k.slice(5).split(',').map(Number);
  if([x,y,a].every(Number.isFinite)&&x>=-10190&&x<=13190&&y>=-3342&&y<=14390&&placeFree11(x,y,a))return
 }
 if(k==='check'){visit(byKey.get('mine'),false);plan9(-336,-510,420);return}
 if(k==='moped11'){open6('row10',false);start10(true,true);return}
 if(k==='cycle10'||k==='rain10'){
  open6('row10',false);start10(true);
  if(k==='rain10'){setClimate10(2);minutes7=1200;time7();Object.assign(climate10,target10);climate10.wet=.85}
  return
 }
 if(k.startsWith('view-')&&SIX.poses[k.slice(5)])return open6(k.slice(5),false);
 if(!k)return open6('street',false);
 visit(byKey.get(k)||POI.find(o=>o.name===k)||byKey.get('tower'),false);
}
function openBuilding(i){
 let six=SIX.register[B[i][0]];
 $('detail6').textContent=six?'住宅细部推演　'+(six[1]||'楼号待核')+'　'+Object.entries(six[2]).map(([k,n])=>({机:'外机',晾:'晾架',表:'表箱',管:'落水管',笼:'窗笼',檐:'雨棚'}[k]||k)+' × '+n).join('　'):'';
 if(SLIVERS.has(B[i][0])){$('slivers').checked=true;dirty=true}
 normalView();active=null;$('building').hidden=false;$('site').hidden=true;$('compare').hidden=true;
 if(isOld()){$('vintage').checked=false;dirty=true}
 $('scroll').scrollTop=0;
 document.querySelectorAll('#book button').forEach(e=>e.classList.remove('on'));
}
function photo(o,i=0){
 const e=$('gallery');e.replaceChildren();$('reference').hidden=true;$('pair').classList.remove('paired');
 o.images.forEach(([src,n],j)=>{
  let b=document.createElement('button');b.textContent=n;b.className=i===j?'on':'';b.onclick=()=>photo(o,j);e.append(b)
 });
 const r=o.images.find(q=>q[1].startsWith('复原')),ref=o.images.find(q=>/^(实景|原图|老照片|花园市场)/.test(q[1]));
 if(r&&ref){
  let compare=document.createElement('button');compare.textContent='原始资料与模型并排看';compare.onclick=()=>{
    $('reference').src=ref[0];$('reference').hidden=false;$('full').src=r[0];$('pair').classList.add('paired');
    $('caption').textContent=o.name+'　·　原始资料与模型（不同视角）';for(const b of e.children)b.classList.toggle('on',b===compare)
  };e.prepend(compare)
 }
 $('caption').textContent=o.name+'　·　'+o.images[i][1];$('full').src=o.images[i][0];
 if(!$('archive').open)$('archive').showModal();
}
function visit(o,put=true){pin9=null;
 if(!o)return;
 normalView();last=active=o;if(o.key==='square')set5(false);if(put)hash(o.key);
 document.body.classList.remove('large');$('fold').textContent='展开视图';
 $('building').hidden=true;$('site').hidden=false;$('result').replaceChildren();$('q').value='';msg('');
 let k=o.key,has=o.x!=null,old=k==='office';
 $('compare').hidden=!old;$('vintage').checked=old;
 let area=o.type==='老片区',entry=k==='mine',court=k==='court';
 for(let t of mainSites)$('go-'+t).classList.toggle('on',k===t);
 const s=$('site');s.replaceChildren();
 function el(tag,text,cl='',parent=s){let e=document.createElement(tag);e.textContent=text;e.className=cl;parent.append(e);return e}
 el('div',entry?'湖南　/　湘潭市雨湖区':old?'2015 年附图　·　矿办归属待证':o.confidence,'k');
 el('h2',entry?'湘潭锰矿':old?'湘锰管理服务中心':o.name);
 if(o.images?.length){
  let b=el('button','','photo');b.onclick=()=>photo(o);
  let im=el('img','','',b);im.src=o.images[0][0];im.alt=o.name;
  el('span',o.images[0][1]+'　 /　共 '+o.images.length+' 张','',b);
 }
 if(court){
   const play=el('button','▶  看 12 秒街区漫游','btnlink');
   play.onclick=()=>{const d=$('cinema');d.showModal();$('film5').play().catch(()=>{})};
  }
  el('p',o.note);
 if(o.images?.length&&o.images.some(q=>q[1].startsWith('复原'))){
  const pair=el('button','原始资料与模型并排看','btnlink');
  pair.onclick=()=>{photo(o);$('gallery').firstChild.click()}
 }
 if(court)el('a','查看独立花坛研究与历史原图　↗','btnlink').href='../v4/palace/index.html';
 if(old)el('p','切换地图右下角的年份，可对比现有楼形和旧院复原。楼高、材质、院坪高差含推演。','sub');
 if(entry){
   el('button','走进文化宫前庭','btnlink').onclick=()=>view5('axis');
   el('button','北上矿山公园　→','backlink').onclick=()=>visit(byKey.get('park'));
  }
 if(k==='square')el('button','切换到文化宫复原','btnlink').onclick=()=>view5('air');if(k==='school')el('div','校界与操场沿 OSM 轮廓。硬地球场、蓝色球台及看台参照照片布置，位置为推演。','sub');
 if(k==='middle')el('div','操场参照卫星影像估绘。圆池和金属星饰参照视频与校园照片。','sub');
 if(k==='tower')el('div','玻璃中庭和灯笼参照现场照片，店招细字、尺度和配色含推演。','sub');
 if(k==='hospital'||k==='tower'){
  const more=el('div','','mini');let close=el('button',k==='tower'?'看大厦门厅':'看门诊正面','',more);
  close.onclick=()=>{
   if(walking)return open6(k==='tower'?'front':'entry');if(cutoff!==20000){visit(o);return}
   span=k==='tower'?30:29;heading=-1.571;elev=.165;cz=k==='tower'?12:16;cy=k==='tower'?-509:-604;
   cutoff=k==='tower'?-492:-583;$('sectionLabel').hidden=false;
   $('sectionLabel').onclick=()=>visit(o);redraw(true)
  }
 }
 if(has){
  el('div',o.lon.toFixed(6)+'° E　'+o.lat.toFixed(6)+'° N','sub');
  const row=el('div','','mini');
  if(o.hl&&ids.has(o.hl))el('button','查看关联面 '+o.hl,'',row).onclick=()=>select(ids.get(o.hl));
  if(area){
    el('a','核对四片区门牌 ↗','',row).href='../v4/areas/四片区复核.html';
    for(let a of POI.filter(p=>p.type==='楼号'&&p.name.startsWith(o.name.slice(0,2))))el('button',a.name.slice(2),'',row).onclick=()=>visit(a);
  }else if(['hospital','school','middle','office'].includes(k)){
   let pat=({hospital:/湘鹤/,school:/湘锰小学/,middle:/中学/,office:/管理服务中心/})[k];
   for(let a of POI.filter(p=>p!==o&&pat.test(p.name)&&p.key.startsWith('site')))el('button',a.name.replace(/湘鹤医院|湘锰小学|湘锰中学|湘锰管理服务中心（现地图）/g,t=>t.includes('现地图')?'现地图点位':''),'',row).onclick=()=>visit(a);
  }
  if(o.type==='楼号')el('div','公开门牌点只用来核对图源面，楼号与轮廓归属仍需复核。','sub');
 }
 if(o.sources?.length){
  const row=el('div','','mini');
  Array.from(new Set(o.sources)).slice(0,5).forEach((url,j)=>{
    let a=el('a','资料 '+(j+1)+' ↗','',row);a.href=url;a.title=url;a.target='_blank';a.rel='noopener noreferrer';
  });
 }
 $('scroll').scrollTop=0;
 $('back').href='../v3/地形对位.html'+(o.hl?'#'+o.hl:'');
 if(has){cx=o.x;cy=o.y;cz=ground(cx,cy)+4;span=o.span||150;heading=old?.29:k==='school'?.52:.44;elev=old?.82:k==='hospital'?.68:.93;}
 else{cx=-236;cy=-633;cz=11;span=1060;heading=.12;elev=1.03}
 if(k==='school'){cx=-605;cy=-327;cz=ground(cx,cy)+5}
 if(old){cx=242;cy=-401;cz=16}
 if(court){mode5=fused?'air':'now';cx=-97;cy=-523;cz=11.5;heading=-1.116;elev=.646;span=canvas.width<canvas.height?108:81}
 if(k==='hospital'){heading=-1.32;elev=.54;span=85;cx=-254;cy=-609;cz=16}
 if(k==='tower'){heading=-1.31;elev=.418;span=63;cz=13}
 if(k==='middle'){cx=150;cy=-1061;cz=25;span=292;heading=-1.16;elev=.93}
 if(k==='school'){heading=.21;elev=.84;span=194}
 if(o.name==='湘锰中学西门'){span=39;heading=-1.67;elev=.62}
 if(o.name==='湘锰小学北门'){span=34;heading=3.065;elev=.38}
 if(o.name==='湘鹤医院西门'){span=63;heading=-1.57;elev=.30;cy=-602;cz=16}
 if(k==='square'){span=152;elev=.63;heading=-.23}
 $('showB').checked=true;$('showR').checked=true;$('settings').open=false;redraw(true);
}
const buttons=new Map();
function labels(){ui5();if(walking){
 if(spots10[spot6]&&$('spawn10').value!==spot6)$('spawn10').value=spot6;
 return
}
 const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(w,h)/span,s=Math.sin(heading),c=Math.cos(heading),u=Math.sin(elev),v=Math.cos(elev),boxes=[];
 const old=isOld();$('past').classList.toggle('on',old);$('today').classList.toggle('on',!old);
 const dist=88/scale,a=Math.pow(10,Math.floor(Math.log10(dist))),d=[5,2,1].find(k=>k*a<=dist)*a;
 $('ruler').style.width=(d*scale)+'px';$('ruler').textContent=d>=1000?d/1000+' km':d+' m';
 const seen=new Set();
 function px(x,y,z){let dx=x-cx,dy=y-cy;return [w/2+scale*(s*dx-c*dy),h/2-scale*((c*dx+s*dy)*u+(z-cz)*v)]}
 render9(px,w,h,scale);
 function overlayRing(ring,line){
  ctx.setLineDash([5,3]);ctx.beginPath();
  for(let [x,y] of ring)ctx.lineTo(...px(x,y,ground(x,y)+.2));
  ctx.closePath();ctx.strokeStyle=line;ctx.lineWidth=2;ctx.stroke();ctx.setLineDash([])
 }
 const kiosk=o=>(active?.key==='hospital'&&o.name.includes('医院')&&span<110)||(active?.key==='tower'&&span<100);
 if($('tags').checked&&cutoff===20000){
  if((active?.key==='school'||span<420)&&Math.abs(cx+600)<680)overlayRing(SURF.campus.ring,'#ffefad');
  if(typeof CAMPUS2!=='undefined'&&(active?.key==='middle'||span<470)&&Math.abs(cx-150)<650)overlayRing(CAMPUS2,'#ffefad');
  const draw=(o,label=o.name,area=false)=>{
   let key=o.key;if(!Number.isFinite(o.x)||seen.has(key))return;
   const isActive=active?.key===key,sw=label.length*(area?16:12.5)+32;
   const r=o.hl&&B[ids.get(o.hl)];let z=ground(o.x,o.y)+.8;
   if(r)z=r[6]-63+r[7];if(key==='office'&&old)z=13;if(fused&&key==='court')z=23;if(fused&&key==='square')return;if(fused&&span<105&&active?.key==='court')return;
   const [x,y]=px(o.x,o.y,z);
   if(x<sw*.5+3||x>w-sw*.5-3||y<44||y>h-20)return;
   if((x<290&&y<112)||(x>w-98&&y<306)||(x<350&&y>h-33))return;
   if(!isActive&&((!active||active?.x!=null)&&span<280&&Math.hypot(x-w*.5,y-h*.5)<55))return;
   if(boxes.some(([l,t,r,b])=>x+sw/2>l&&x-sw/2<r&&y>t&&y-40<b))return;
   let e=buttons.get(key);if(!e){
    e=document.createElement('button');e.title=o.name;e.addEventListener('click',()=>o.zone?select(ids.get(o.zone)):visit(o));buttons.set(key,e);$('labels').append(e)
   }
   e.textContent=label;e.className=isActive?'active':area?'area':'';e.style.left=x+'px';e.style.top=y-13+'px';e.style.display='flex';e.style.setProperty('--c',area?'#cf9d58':key==='hospital'?'#b53e24':o.type==='楼号'?'#c48339':'#217264');
   if(!area)e.prepend(document.createElement('i'));
   seen.add(key);boxes.push([x-sw/2,y-46,x+sw/2,y+3]);
  };
  if(span>2100){
   for(let [name,id]of DETAIL[1]){
    const r=B[ids.get(id)];draw({name,zone:id,key:'zone'+id,x:r[4],y:r[5]},name,true)
   }
  }else{
   if(active&&active.x!=null&&span>112)draw(active,active.key==='office'?'管理服务中心 · 2015':active.key==='court'?(fused?'文化宫 · 推定':'文化宫 · 导航点'):active.name);
   for(const o of [POI[1],...POI.slice(6,10),...POI.slice(2,6),byKey.get('tower'),...POI.slice(10)]){
     if(o===active&&span<=112)continue;
     if(kiosk(o))continue;
     if(o.tier===2&&o.key!=='tower'&&span>790&&!['鹤龄大厦','鹤岭农贸市场','中国邮政','鹤龄派出所','鹤岭广场'].includes(o.name))continue;
     if(o.tier===3&&span>425||o.tier===4&&span>392)continue;
     draw(o,o.key==='court'?(fused?'文化宫 · 推定':'文化宫 · 导航点'):o.key==='office'?'管理服务中心 · 2015':o.key==='middle'?'湘锰中学':o.name,o.type==='老片区');
   }
  }
  const used=new Set();
  for(const [name,points] of ROADS){
    if(used.has(name)||points.length<2)continue;
    let a=null,prev=null;
    for(let [x,y,z]of points){
      let p=px(x,y,z+.22);
      if(!a){a=p;continue}
      if(Math.hypot(a[0]-p[0],a[1]-p[1])<name.length*16+22)continue;
      let X=(a[0]+p[0])/2,Y=(a[1]+p[1])/2,ang=Math.atan2(p[1]-a[1],p[0]-a[0]);a=p;
      if(X<50||X>w-50||Y<90||Y>h-65||boxes.some(([l,t,r,b])=>X+36>l&&X-36<r&&Y+35>t&&Y-35<b))continue;
      ctx.save();ctx.translate(X,Y);ctx.rotate(Math.cos(ang)<0?ang+PI:ang);ctx.font='bold 12px Microsoft YaHei';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#394636ca';ctx.fillStyle='#fff1bd';ctx.strokeText(name,0,4);ctx.fillText(name,0,4);ctx.restore();used.add(name);break;
    }
  }
 }
 for(let [k,e] of buttons)if(!seen.has(k))e.style.display='none';
}

let walking=false,fused=true,clay=false,mode5='air';
const court5=byKey.get('court'),ref5=[court5.x,court5.y,court5.lon,court5.lat];
for(const o of POI)o.images=[];
let spot6=null;
const loc6={roam:'tower',signal:'tower',foot:'middle',far:'middle',close:'middle',side:'middle',pond:'middle',street:'tower',front:'tower',kiosk:'tower',shops7:'tower',market:'tower',stall:'tower',shops:'tower',avenue:'tower',campus:'middle',stand:'middle',quad:'middle',playground:'school',lane2:'yuejin',entry:'hospital'};
const menu6={roam:'沿街走',signal:'路口',foot:'校园走',close:'教学楼',pond:'圆池',side:'侧翼',street:'主街',front:'大厦',hospital:'医院',school:'小学',lane2:'跃进巷'};

let return7;
function backToMap7(){
 if(spot6==='here'&&return7){
  normalView();[cx,cy,cz,heading,elev,span]=return7;return7=null;
  ui5();redraw(true);return;
 }
 if(active)visit(active);else select(selected)
}
const AIR8=[["field", "田径场上空", "221006", 19, "middle", [-40, -1107, 115, 170, -1107, 17, 31], [-13, -1108, 104, 171, -1107, 17, 31]], ["stand8", "蓝顶主席台", "220926", 10, "middle", [152, -1092, 59, 151, -1057, 26, 31], [152, -1089, 50, 151, -1057, 26, 31]], ["gable", "教学楼山墙", "220926", 14, "middle", [115, -1046, 36, 141, -1017, 31, 27], [122, -1054, 42, 140, -1018, 31, 27]], ["orbit", "校园环飞", "220926", 16, "middle", [93, -1072, 60, 141, -1024, 29, 30], [113, -1081, 65, 143, -1024, 29, 30]], ["bazaar", "街市与摊棚", "220954", 13, "tower", [-312, -489, 17.1, -349, -492, 6.5, 26], [-324, -489.5, 15.2, -365, -493, 6, 26]], ["avenue8", "主街纵深", "220954", 55, "tower", [-291, -494, 38, -355, -491, 8, 34], [-305, -495, 31, -364, -491, 8, 34]], ["rise", "街区天际线", "220954", 22, "tower", [-392, -494, 36, -236, -484, 15, 36], [-402, -490, 49, -229, -483, 15, 36]], ["blocks", "家属院屋顶", "220957", 14, "hongqi", [70, -561, 43, 38, -427, 27, 36], [89, -555, 49, 57, -427, 26, 36]], ["depot", "红砖机库", "220957", 36, "rail", [-52, 34, 23, 5, 4, 5, 32], [-46, 41, 26, 9, 2, 5, 32]], ["freight", "货车与股道", "220957", 50, "rail", [61, -17, 11, -55, -18, 3.4, 34], [38, -17, 10, -72, -15, 3, 34]], ["yard8", "老站全景", "221006", 52, "rail", [103, -19, 30, -8, -10, 4, 30], [73, -18, 25, -21, -10, 4, 30]]];
AIR8.splice(4,0,...[["fan11","矿山公园南广场","221006",26,"park",[495.8421,-1085.5501,177,746.0099,-858.2352,48,31],[534.9382,-1044.6051,168,747.5583,-854.4139,51,31]],["headframe11","红架与山脊","221006",38,"park",[688.23,-848.09,103.57,752.4,-804.5,81.7,38],[709.27,-819.37,95.8,753.67,-802.7,82.5,36]],["plaza11","扇形广场与新厂房","220957",59,"park",[761.0538,-737.1498,128,749.1604,-878.8768,64,27],[762.3901,-770.6642,118,743.525,-890.2012,62,27]],["terrace11","树池与台阶","221006",44,"park",[626.9318,-857.6126,92,742.1027,-885.9613,54,25],[662.7191,-861.646,84,743.9436,-887.2306,54,25]]]);
AIR8.splice(AIR8.findIndex(a=>a[0]==='depot'),0,
 ["hotel11","鹤岭大厦正街","221006",2,"tower",[-391,-467,37,-335,-506,11,32],[-377,-468,32,-331,-505,11,31]],
 ["cross11","药房与医院路口","220959",5,"hospital",[-252,-484,31,-305,-495,11,32],[-272,-483,20,-307,-495,10,35]],
 ["gates11","门诊前院","220959",5,"hospital",[-231,-553,34,-254,-603,15.94,34],[-246,-568,27,-254,-603,15,32]],
 ["petal11","粉栏板外廊","220951",31,"school",[-613,-320,23,-585,-287,17.2,30],[-612,-301,18,-586,-284,16.4,30]],
 ["playground11","小学操场","220951",39,"school",[-676,-401,52,-608,-344,14,28],[-663,-381,43,-609,-344,14,29]],
 ["rows11","红旗楼间","221006",11,"hongqi",[184,-393,36,146,-449,13,34],[172,-405,32,149,-449,13,34]],
 ["brickAir11","红窗老楼与后巷","220957",11,"hospital",[-280,-557,43,-321,-614,16,36],[-282,-578,39,-318,-620,15,33]],
 ["yardWay11","果沙塘院落","220957",22,"guosha",[-146,-301,51,-215,-296,12,32],[-168,-303,45,-213,-292,12,33]],
 ["oldWarehouse11","老站月台","221002",10,"rail",[-24,-12,6.5,6,1,4,29],[-14,-12,5.3,17,0,4,28]]);
AIR8.splice(4,0,
 ["bankSky11","老十字街 · 红砖楼","221006",8,"guosha",[-21.151,-520.9342,75.7186,-80.5446,-420.3878,19.8325,29.0484],[-28.193,-511.1542,69.2926,-83.2846,-416.8438,18.3125,29.0484]],
 ["westCourt11","果沙街区全景","220957",64,"guosha",[-62,-683,98,-133,-419,13.7,23.5],[-70,-656,88,-132,-420,15.1,23.5]],
 ["millSky11","厂房与扇形广场","220957",61,"park",[740,-736,132,762,-942,53,19],[744,-772,122,765,-943,55,19]]);
AIR8.splice(5,0,
 ['plazaAir11','鹤岭广场 · 推演','220959',18,'square',[-106,-472,38,-89,-528,6.2,26],[-91,-493,30,-88,-531,5.8,28]],
 ['oldAir11','旧文化宫 · 位置推定','220959',16,'court',[-106,-472,38,-97,-528,9.4,26],[-91,-493,30,-97,-532,10.7,28]]);
// The midpoints of both shots use a two-view fit in the authors' local park coordinates.
AIR8.splice(AIR8.findIndex(s=>s[0]==='terrace11'),1,
 ["wing11","树阵与环路","221006",41,"park",[634.9,-814.709,97.9306,728.5023,-889.7997,52.6252,24.5749],[648.58,-821.589,93.6106,742.1823,-896.6797,48.3052,25.1009]],
 ["terrace11","石坪与双列灯座","221006",44,"park",[619.685,-846.726,96.2198,736.0342,-876.1004,51.7352,24.6922],[633.365,-853.606,91.8998,749.7142,-882.9804,47.4152,25.2182]]);
AIR8.splice(AIR8.findIndex(a=>a[0]==='millSky11')+1,0,
 ["plantPan11","山脊望向厂区","220957",61,"park",[675.398,-711.09,130.181,730.96,-997.228,54.399,30.76],[701.938,-711.09,133.481,764.34,-992.83,52.639,32.64]],
 ['westOffice11','办公楼与厂房','221006',44,'park',[943.67,-954.91,89,1019,-905.63,63.8,29],[968.34,-861.15,83.5,1013,-894.25,64,31]]);
// The local study remains in v7. Replace its flight IDs with town-coordinate views.
for(let j=AIR8.length-1;j>=0;j--)if(AIR8[j][4]==='rail')AIR8.splice(j,1);
AIR8.push(
 ["depot","鹤岭老站 · 机库","220957",38,"mine",[-1368.3847,-511.8829,24.602,-1331.2582,-507.5986,14.4276,22.82061],[-1357.6291,-511.3188,20.602,-1331.2582,-507.5986,14.4276,22.82061]],
 ["warehouse11","机库与修理房","220957",32,"mine",[-1344.6485,-422.0033,27.716,-1319.1549,-445.4442,21.5592,28.18165],[-1322.8625,-411.9352,28.216,-1319.1549,-445.4442,21.5592,28.18165]],
 ["yard8","老站北端","221006",54,"mine",[-1169.5018,-449.6431,23.494,-1212.0883,-466.9458,13.9833,29.01902],[-1194.793,-461.6615,20.794,-1212.0883,-466.9458,13.9833,29.01902]],
 ["freight","货车与股道","220957",50,"mine",[-1230.7823,-507.3597,10.016,-1274.2559,-527.7049,6.5973,34.44852],[-1259.3521,-521.8187,7.216,-1274.2559,-527.7049,6.5973,34.44852]],
 ["oldWarehouse11","蓝窗站房","221002",8,"mine",[-1304.0531,-535.4957,1.896,-1280.2919,-510.0167,0.1833,24.00006],[-1298.7744,-532.6155,1.096,-1280.2919,-510.0167,0.1833,24.00006]],
 ["engineAir11","西院蒸汽机车","220957",38,"mine",[-1290.9749,-449.1458,11.26,-1309.19,-480.8453,-1.7809,29.26016],[-1302.0525,-453.7804,8.54,-1309.19,-480.8453,-1.7809,29.26016]],
 ["redRoof11","红棚和机务院","221006",56,"mine",[-1254.4383,-394.8609,21.593,-1279.2783,-423.9387,16.388,28.33131],[-1284.3325,-392.1517,27.593,-1279.2783,-423.9387,16.388,28.33131]]);
AIR8.push(
 ["gateAir11","公司门前与道口","220959",26,"mine",[-964,-365,15,-954,-314,5,27],[-949,-350,12,-950,-311,6,28]],
 ["craneAir11","装卸场与吊梁","220957",47,"mine",[-867,-337,39,-923,-286,3.9,25],[-882,-347,32,-931,-294,6.2,28]],
 ["railEast11","东街和车站","221006",56,"mine",[-1174,-587,46,-1280,-519,3,26],[-1187,-560,37,-1306,-523,4,28]],
 ["bridgeSouth11","道口与桥下步道","221006",54,"mine",[-2212,-659,44,-2190,-714,-.7,27],[-2189,-650,37,-2168,-709,3.1,25]],
 ["speedAir11","沪昆高铁与老线","221006",54,"mine",[-2034,-822,49,-2152,-716,16,29],[-2076,-793,42,-2157,-687,20,28]],
 ["trainAir11","列车出谷","221006",54,"mine",[-2196,-765,38,-2139,-676,19,28],[-2181,-706,33,-2141,-635,21.5,29]]);
AIR8.push(["red81Sky","红旗村 · 白楼与背巷","rain",30,"hongqi",[252.16,-934.48,64.25,159.132,-906.502,27.62,27.9],[234.69,-854.337,52.951,162.26,-901.726,25.151,28.14]]);
AIR8.push(["court82Sky","红旗村 · 长楼的落差","rain",79,"hongqi",[184.38,-943.851,57.627,133.823,-898.173,25.978,26.5],[160.179,-912.805,46.961,132.029,-887.491,22.861,24.9]]);
AIR8.push(["plazaTrack11","蓝顶街楼与双联球场","221006","13_18","square",[-65.791053,-444.197591,81.307061,-72.8753404600597,-584.0182363682118,6.690795689173811,29.614014],[-67.372297,-459.108328,79.554051,-73.42746179428508,-598.9773202009666,5.064115617337748,29.614014]]);
AIR8.push(["plazaBack11","朝集市望广场","220957","64_05","square",[-290,-725,105.742,-222.29191470198265,-602.4617807160704,78.3814354969149,31.842],[-257.36,-742.67,100.844,-199.6610693380556,-615.1128230146647,77.53205916472093,30.816]]);
AIR8.push(["beltSky11","转运塔与立交廊","iron","312","mine",[-616.3054091793736,420.3651551775004,37.0145,-611.8546734702678,280.4359196630887,-11.565544288815993,29.682000000000002],[-566.0127803846027,403.85871578967726,27.3435,-645.547748559163,288.6450497709636,-4.110252731617454,27.54]]);
AIR8.push(["trussAir11","从钢桁架回望双塔","iron","354","mine",[-717.061484410919,240.9932484668197,51.725249999999996,-612.5505533580815,334.14616195034444,-10.794906479843313,27.252],[-685.3592257591165,273.132587534685,36.291549999999994,-585.2423707665325,370.9927701749903,-12.288494288815997,27.773999999999997]]);
AIR8.push(["officeAirH11","合力办公楼 · 弧形窗带","iron","154.42","mine",[-581.24,419.58,26.94,-468.2813355061758,336.8736512970639,-26.717591988043818,30.006],[-577.61,385.34499999999997,18.224,-440.5987350710277,414.11848228079054,-20.220858765905103,27.36]]);
const fly8=new Map(AIR8.map(v=>[v[0],v])),rail8=()=>walking&&fly8.get(spot6)?.[4]==='rail';
function flightPose8(k,t=.5){
 const [,label,src,sec,site,a,b]=fly8.get(k);
 const v=t*t*(3-2*t)*.5+t*.5;
 let [x,y,z,u,w,h,l]=a.map((n,i)=>n+(b[i]-n)*v);
 return [x,y,z,Math.atan2(w-y,u-x),Math.atan2(z-h,Math.hypot(u-x,w-y)),l]
}
let flyToken8=0,flying8=false,advancing8=false;
const select8=$('air8');select8.options[0].textContent='航拍 · '+AIR8.length+' 个机位';
for(const [key,n,src,sec,loc]of AIR8){
 SIX.poses[key]=flightPose8(key);loc6[key]=loc==='rail'?'mine':loc;
 let el=new Option((loc==='rail'?'老站 · ':'')+n,key);select8.add(el)
}
function stopFly8(){
 ++flyToken8;flying8=false;$('auto8').textContent='连飞';$('auto8').classList.remove('on')
}
function ui8(){
 let a=fly8.get(spot6);if(flying8&&!a&&!advancing8)stopFly8();
 if(select8.value!==(a?spot6:''))select8.value=a?spot6:'';
 if($('source8').dataset.key===(a?spot6:''))return;
 $('source8').dataset.key=a?spot6:'';
 if(!a){$('source8').hidden=true;return}
 $('source8').hidden=!FRAMES11[a[2]+'-'+a[3]];$('source8').textContent=rail8()?'局部推演 · 原片 ↗':'看原片 ↗';$('source8').href=FRAMES11[a[2]+'-'+a[3]]||'#'
}
function fly8From(key,single=false){
 stopFly8();const id=flyToken8;flying8=true;$('auto8').textContent='暂停';$('auto8').classList.add('on');
 function run(k){
  if(id!==flyToken8)return;
  advancing8=true;open6(k);advancing8=false;let start=0,prev=0,clock=0;
  function frame(t){
   if(id!==flyToken8)return;if(spot6!==k||!walking){stopFly8();return}
   if(!start)start=t;
   if(ready&&!document.hidden&&prev&&(!dirty||t-start>1500))clock+=Math.min(80,t-prev);
   prev=t;
   const f=clamp(clock/5600,0,1);
   [cx,cy,cz,heading,elev]=flightPose8(k,f);
   redraw(true);
   if(f<1)requestAnimationFrame(frame);
   else{
    const next=AIR8.findIndex(r=>r[0]===k)+1;
    if(single||next===AIR8.length)stopFly8();else run(AIR8[next][0]);
   }
  }
  requestAnimationFrame(frame)
 }
 run(key)
}
select8.onchange=()=>{if(select8.value)fly8From(select8.value,true);select8.blur()};
$('auto8').onclick=()=>flying8?stopFly8():fly8From(fly8.has(spot6)?spot6:AIR8[0][0]);
canvas.addEventListener('pointerdown',stopFly8);canvas.addEventListener('wheel',stopFly8);
window.addEventListener('keydown',e=>{if(flying8&&['w','s','a','d','Escape'].includes(e.key))stopFly8()});
function railPanel8(k){
 const a=fly8.get(k),site=$('site');site.replaceChildren();
 const label=document.createElement('div');label.className='k';label.textContent='鹤岭老站　/　局部坐标 · 待定位';
 const title=document.createElement('h2');title.textContent=a[1];
 let note=document.createElement('p');note.textContent='飞书 '+a[2]+' 第 '+a[3]+' 秒。老站机库、股道、车列与远景按视频推演，未绑定到未经证实的全镇地块。回地图返回矿区总览。';
 site.append(label,title,note)
}

function open6(k,put=true){reset10();
 const came=SIX.poses[k];if(!came)return;
 dateFor11(k,false);
 if(['viaduct11','level11','speedAir11','bridgeSouth11','trainAir11'].includes(k))trainClock11=k==='trainAir11'?1.44:.254;
 if(k==='here')return7=[cx,cy,cz,heading,elev,span];
 else {return7=null;visit(byKey.get(loc6[k]||k),false)}
 spot6=k;walking=true;mode5=k;if(rail8())railPanel8(k);
 [cx,cy,cz,heading,elev]=came;
 rig11.facing=rig11.bearing=heading;
 if(free7()){[cx,cy]=safe7(cx,cy)||[cx,cy];cz=surface7(cx,cy)[0]+1.66;}
 span=82;ui5();redraw(true);
 if(put)history.replaceState(null,'','#view-'+k);
}
for(const [k,n] of Object.entries(menu6)){
 const b=document.createElement('button');b.id='look-'+k;b.textContent=n;b.onclick=()=>open6(k);$('street6').append(b)
}
let exit6=document.createElement('button');exit6.id='exit6';exit6.textContent='回地图';exit6.onclick=backToMap7;$('street6').append(exit6);
// A single courtyard may be seen in either the original study or the plaza recording.
function dateFor11(k,safe){
 if(['plazaTrack11','plazaBack11','basket11','blue11','fieldstall11','awning11'].includes(k)||k==='shade11'||k==='gStone11'||k==='bus11'||k==='plazaAir11')sceneDate11(false,safe);
 if(k==='plantPan11'||k==='terrace11'||k==='wing11'||k==='palace11'||k==='porch11'||k==='oldAir11')sceneDate11(true,safe)
}
function sceneDate11(value,safe){
 if(value===fused)return;
 set5(value);if(walkingField11)walkingField11.cache.fill(0);
 if(safe&&free7()&&((Math.abs(cx+97)<39&&Math.abs(cy+535)<58)||(Math.abs(cx-759)<19&&Math.abs(cy+886)<44))){
  const spot=safe7(cx,cy,ride10.bike?.62:.37);
  if(spot){[cx,cy]=spot;cz=surface7(cx,cy)[0]+(ride10.bike?1.533:1.66)}
 }
 redraw(true)
}
function set5(v){
 fused=v;
 const [x,y,lon,lat]=v?[-97,-546,112.857-181.6/98386.374,27.973-726.21/110819.015]:ref5;
 Object.assign(court5,{name:v?'湘锰文化宫':'锰矿文化宫导航点',x,y,lon,lat,confidence:v?'老照片复原　/　位置与朝向推定':'现状底图　/　旧名导航点',note:v?'主楼和花坛参照老照片，试放在鹤岭广场一带。两侧店铺与宿舍为推演。切换到现状可查看原导航点，距试放门面约 68 米。':'以下坐标来自公开导航点。保留现状广场与街区，供对照文化宫选址。'});
 $('fusion').checked=v
}
set5(true);
function ui5(){ui8();if(!free7()&&$('spawn10').value)$('spawn10').value='';document.body.classList.toggle('free7',free7());$('land7').hidden=walking;
 document.body.classList.toggle('walking',walking);
 $('tour').hidden=!!spot6||active?.key!=='court'&&!walking;
 $('street6').hidden=(!spot6&&active?.key==='court')||(!spot6&&walking);
 for(let b of $('street6').querySelectorAll('button'))b.classList.toggle('on',b.id==='look-'+spot6);
 $('enter360').hidden=!fused;for(let b of $('tour').querySelectorAll('button'))b.classList.toggle('on',(b.id==='back5'?'back':b.id)===mode5);
 $('gray').classList.toggle('on',clay);
 $('gray').textContent=clay?'彩色':'灰模';
}
function view5(name){
 const old=name==='now';
 if(!walking&&old&&active?.key==='court'){
   const pose=[cx,cy,cz,span,heading,elev];set5(false);visit(court5);[cx,cy,cz,span,heading,elev]=pose
 }else{
   set5(!old);visit(court5);
 }
 mode5=name;walking=!['air','now'].includes(name);
 if(walking){
   const p=({axis:[-98,-497,1.64,-1.56,-.092],alley:[-86.6,-497.4,1.62,-1.24,-.076],back:[-98,-539,1.7,1.8,-.03]})[name];
   [cx,cy,cz,heading,elev]=p;cz+=7.38;span=68;
 }
 ui5();redraw(true);
}
for(let name of ['air','axis','alley','now','back5'])$(name).onclick=()=>view5(name==='back5'?'back':name);
$('gray').onclick=()=>{clay=!clay;ui5();redraw()};
$('fusion').onchange=()=>{if(active===court5)view5($('fusion').checked?'air':'now');else{set5($('fusion').checked);redraw(true)}};

// All coordinates in local meters. Collision rings use the same origin as Blender.
const free7=()=>walking&&!rig11.drone&&(['roam','foot','here','signal'].includes(spot6)||!!spots10[spot6]);
let roadPlanes11,gradePlanes11;
const finish11=new Map(),cell11=(x,y)=>Math.floor(x*.5)*16384+Math.floor(y*.5);
const wild11=new Map(),grid7=new Map(),road7=new Map(),key7=(x,y)=>Math.floor(x/24)*4096+Math.floor(y/24);
function index7(g,x0,y0,x1,y1,o){
 for(let x=Math.floor(x0/24);x<=Math.floor(x1/24);x++)for(let y=Math.floor(y0/24);y<=Math.floor(y1/24);y++){
  const k=x*4096+y;if(!g.has(k))g.set(k,[]);g.get(k).push(o);
 }
}
function obstacle7(rings){
 const a=rings[0].map(p=>p[0]),b=rings[0].map(p=>p[1]);
 index7(grid7,Math.min(...a)-1,Math.min(...b)-1,Math.max(...a)+1,Math.max(...b)+1,rings)
}
function rect7(x,y,w,h){obstacle7([[[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]]])}
function prepare7(p,indices,flora,v,f,grounds11,reserve){
 // Match the original concrete platforms and track surfaces, including the sloped clinic yard.
 if(grounds11)for(let i=154782;i<174006;i+=3){
  const j=4*i,k=grounds11[j+3];
  if(k<56||k>68||k===64||i>=159036&&i<171354)continue;
  const row=[0,4,8].map(b=>[grounds11[j+b],grounds11[j+b+1],grounds11[j+b+2]]);
  if(row.every(([x,y,z])=>Math.abs(z-ground(x,y))<.37))DISTRICT11.tops.push(row)
 }
 for(let [i,rings]of BOUNDS7.entries())if(!DISTRICT11.splits?.[KEYS9[i]])obstacle7(rings);
 for(let [x,y,z,h]of DISTRICT11.plants)if(h>2.6&&z-ground(x,y)<3.29&&!reserve(x,y,3.4))index7(grid7,x-1,y-1,x+1,y+1,{x,y,r:Math.min(.33,h*.026)});
 for(let ring of DISTRICT11.solids)obstacle7([ring]);
 let at=0;
 gradePlanes11=new Float64Array(10*[DISTRICT11,...DISTRICT11.epochs].reduce((s,l)=>s+l.tops.length+l.survey.length/9,0));
 for(const [era,layer]of [[-1,DISTRICT11],...DISTRICT11.epochs.entries()]){
 if(era>=0)for(let r of layer.solids){const item=[r];item.era11=era;obstacle7(item)}
 function addFace(x,y,z,X,Y,Z,P,Q,H){
  let u=X-x,v=Y-y,m=P-x,n=Q-y,d=u*n-m*v;
  if(Math.abs(d)<.0001)return;
  const ob=at;let q=gradePlanes11;
  q[at++]=x;q[at++]=y;q[at++]=z;q[at++]=n/d;q[at++]=-m/d;
  q[at++]=-v/d;q[at++]=u/d;q[at++]=Z-z;q[at++]=H-z;q[at++]=era;
  for(let ix=Math.floor(Math.min(x,X,P)*.5);ix<=Math.floor(Math.max(x,X,P)*.5);ix++)
  for(let iy=Math.floor(Math.min(y,Y,Q)*.5);iy<=Math.floor(Math.max(y,Y,Q)*.5);iy++){
   const index=ix*16384+iy;if(!finish11.has(index))finish11.set(index,[]);finish11.get(index).push(ob)
  }
 }
 const a=layer.survey,n=a.length/9;
 for(let i=0;i<n;i++)addFace(a[i],a[i+n],a[i+2*n],a[i+3*n],a[i+4*n],a[i+5*n],a[i+6*n],a[i+7*n],a[i+8*n]);
 for(let [a,b,c]of layer.tops)addFace(...a,...b,...c);
 delete layer.survey;layer.tops.length=0
 }
 BOUNDS7.length=0;
 // Every FRONT10 elevation has a matched replacement or retained source outline.
 if(DISTRICT11.retired.length!==FRONT10.ranges.length)for(let r of FRONT10.colliders)obstacle7([r]);
 for(let [x,y] of [[-259,-602.2],[-249,-602.15]])rect7(x,y,.15,.15);
 rect7(-336,-508.6,28,1.28);rect7(-336,-506.22,5.88,1.47);
 rect7(-305.9,-498.5,.77,9.3);rect7(143,-1019,9.39,19.7);
 rect7(134.24,-1019.05,1.76,4.58);rect7(126.95,-1019.05,.46,9.9);
 for(let i=0;i<flora.length;i+=4)if(flora[i+3]>2.4){
  let x=flora[i],y=flora[i+1];
  if(Math.abs(x-132)<2.8&&Math.abs(y+1015)<14)continue;
  index7(grid7,x-1,y-1,x+1,y+1,{x,y,r:Math.min(.32,.026*flora[i+3])})
 }
 // Derive vehicle bodies from the last 7704 triangle indices, excluding any preceding curb paint.
 for(let [x,y,r,o,n] of SIX.ranges)if((n===7704||n===7734)){
  let l=1e6,b=1e6,h=-1e6,t=-1e6;
  for(let i=o+n-7704;i<o+n;i++){let k=4*f[i];l=Math.min(l,v[k]);b=Math.min(b,v[k+1]);h=Math.max(h,v[k]);t=Math.max(t,v[k+1])}
  rect7((l+h)/2,(t+b)/2,(h-l)*.46,(t-b)*.47);
 }
 // Count horizontal surfaces before allocating. The road mesh also contains many
 // vertical curb and pole triangles that cannot possibly support an actor.
 let count=0;
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i]*4,b=indices[i+1]*4,c=indices[i+2]*4;
  const u=p[b]-p[a],v=p[b+1]-p[a+1],m=p[c]-p[a],n=p[c+1]-p[a+1];
  if(Math.abs(u*n-m*v)>=.001&&Math.max(Math.abs(u),Math.abs(v),Math.abs(m),Math.abs(n))<=130)count++
 }
 roadPlanes11=new Float64Array(10*count);at=0;
 for(let i=0;i<indices.length;i+=3){
  let a=indices[i]*4,b=indices[i+1]*4,c=indices[i+2]*4;
  const x=p[a],y=p[a+1],z=p[a+2],u=p[b]-x,vv=p[b+1]-y,m=p[c]-x,n=p[c+1]-y,d=u*n-m*vv;
  if(Math.abs(d)<.001||Math.max(Math.abs(u),Math.abs(vv),Math.abs(m),Math.abs(n))>130)continue;
  index7(road7,x+Math.min(0,u,m),y+Math.min(0,vv,n),x+Math.max(0,u,m),y+Math.max(0,vv,n),at);
  const q=roadPlanes11;
  q[at++]=x;q[at++]=y;q[at++]=z;q[at++]=n/d;q[at++]=-m/d;
  q[at++]=-vv/d;q[at++]=u/d;q[at++]=p[b+2]-z;q[at++]=p[c+2]-z;q[at++]=Number(p[a+3]===64);
 }
}
function surface7(x,y){
 let z=ground(x,y),water=false;
 const w=roadPlanes11;
 const road=road7.get(key7(x,y));
 if(road)for(let i of road){
  let dx=x-w[i],dy=y-w[i+1],s=dx*w[i+3]+dy*w[i+4],t=dx*w[i+5]+dy*w[i+6];
  if(s>=0&&t>=0&&s+t<=1){
   let a=w[i+2]+s*w[i+7]+t*w[i+8];if(a>z-.03&&a<z+2.6){water=!!w[i+9];z=Math.max(z,a)}
  }
 }
 const plane=finish11.get(cell11(x,y)),q=gradePlanes11;
 if(plane)for(let i of plane){
  if(q[i+9]>=0&&q[i+9]!==+fused)continue;
  let dx=x-q[i],dy=y-q[i+1],s=dx*q[i+3]+dy*q[i+4],t=dx*q[i+5]+dy*q[i+6];
  if(s>=-.00001&&t>=-.00001&&s+t<=1.00001)z=Math.max(z,q[i+2]+s*q[i+7]+t*q[i+8])
 }
 if(x>126.6&&x<134.29&&Math.abs(y+1019.05)<=21.511)z=Math.max(z,25.36);
 if(x>112&&x<136.3&&Math.abs(y+1019.05)<18)z=Math.max(z,x>126.6?25.37:25.34);
 return [z,water];
}
function blocked7(x,y,r=.29){
 if(x< -10199||x>13199||y< -3349||y>14399||Math.hypot(x-119.36,y+1019.05)<6.7+r||surface7(x,y)[1])return true;
 if(wild11.size){
  let u=Math.floor(x/24),v=Math.floor(y/24);
  for(let i=Math.floor((x-r-.33)/24);i<=Math.floor((x+r+.33)/24);i++)for(let j=Math.floor((y-r-.33)/24);j<=Math.floor((y+r+.33)/24);j++){
   const a=wild11.get(i*4096+j);
   if(a)for(let z=0;z<a.length;z+=3)if((x-a[z])**2+(y-a[z+1])**2<(r+a[z+2])**2)return true
  }
 }
 for(let item of grid7.get(key7(x,y))||[]){
  if(item.era11>=0&&item.era11!==+fused)continue;
  if(item.optional9&&!$('slivers').checked)continue; if(item.r){if((x-item.x)**2+(y-item.y)**2<(item.r+r)**2)return true;continue}
  let hit=false;
  for(let ring of item)for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   let [a,b]=ring[i],[c,d]=ring[j],u=c-a,v=d-b;
   let t=clamp(((x-a)*u+(y-b)*v)/(u*u+v*v||1),0,1);
   if((x-a-t*u)**2+(y-b-t*v)**2<r*r)return true;
   if((b>y)!=(d>y)&&x<a+u*(y-b)/v)hit=!hit;
  }
  if(hit)return true
 }
 return false
}
function safe7(x,y,r=.365){
 if(!blocked7(x,y,r))return [x,y];
 for(let i=1;i<201;i++)for(let j=0;j<36;j++){
  const a=x+.64*i*Math.cos(j*PI/18),b=y+.64*i*Math.sin(j*PI/18);
  if(!blocked7(a,b,r))return [a,b]
 }
 return null
}
function roam7(dx,dy){
 let n=Math.ceil(Math.hypot(dx,dy)/.145);dx/=n;dy/=n;
 function attempt(x,y){
  if(blocked7(x,y)||hitsCar11(x,y,.265))return false;
  let z=surface7(x,y)[0]+1.66;
  if(Math.abs(z-cz)>.45)return false;
  cx=x;cy=y;cz=z;return true
 }
 for(let i=0;i<n;i++)if(!attempt(cx+dx,cy+dy)){if(dx)attempt(cx+dx,cy);if(dy)attempt(cx,cy+dy)}
 redraw(true)
}
SIX.poses.signal=[-365.7,-494,0,.33,-.065,21];
SIX.poses.roam=[-337.8,-499.92,0,-1.17,-.207,22];
SIX.poses.foot=[128.93,-1005.3,0,-1.08,-.12,21];
function start7(){
 let entry=landHere7(),p=entry?entry.slice(0,2):safe7(cx,cy);if(!p)return msg('附近没有找到可落脚的位置');
 SIX.poses.here=[...p,0,entry?entry[2]:heading,-.075,21];loc6.here=active?.key||'tower';open6('here',false)
}


function landHere7(){
 let a=heading,best=-1,q;
 for(let i=0;i<32;i++){
  const phi=a+Math.floor((i+1)/2)*(i%2?1:-1)*Math.PI/16;
  for(let j=1;j<36;j++){
   let x=cx-j*1.25*Math.cos(phi),y=cy-j*1.25*Math.sin(phi);
   if(blocked7(x,y,.68))continue;
   let space=0;
   for(let l=1;l<=7;l++)if(!blocked7(x+l*Math.cos(phi),y+l*Math.sin(phi)))space++;else break;
   let merit=space-j*.068-i*.042;
   if(merit>best){best=merit;q=[x,y,phi]}
   if(space>=7)break
  }
 }
 return q
}

// Construct lanes from the town's source OSM polylines. Consecutive control points
// are trimmed before each bend, then resampled in metres. Right-hand traffic.
const roadLanes11=[];
function highway11(id){
 let way=MAP9.roads.find(a=>a[0]==='highway'&&String(a[1])===String(id));
 return way?way[6].reduce((a,b)=>a.length>b.length?a:b,[]):[]
}
function createLane11(points,closed,offset=1.59){
 const way=[];
 for(let p of points)if(!way.length||Math.hypot(...minus11xy(way.at(-1),p))>.073)way.push(p.slice());
 if(closed&&Math.hypot(...minus11xy(way[0],way.at(-1)))<.12)way.pop();
 const curve=[];
 function trim(o,p,d){
  const l=Math.hypot(p[0]-o[0],p[1]-o[1]);
  const s=Math.min(.427,d/Math.max(l,.001));
  return [o[0]+s*(p[0]-o[0]),o[1]+s*(p[1]-o[1])]
 }
 for(let i=0;i<way.length;i++){
  let c=way[i],u=way[(i+way.length-1)%way.length],v=way[(i+1)%way.length];
  if(!closed&&(i===0||i===way.length-1)){curve.push(c);continue}
  const a1=Math.atan2(c[1]-u[1],c[0]-u[0]),a2=Math.atan2(v[1]-c[1],v[0]-c[0]);
  const theta=angle11(a2-a1),sign=Math.sign(theta),tan=Math.tan(Math.abs(theta)*.5);
  if(Math.abs(theta)<.006){curve.push(c);continue}
  const r=Math.min(Math.abs(theta)>1.92?7.39:Math.abs(theta)>.83?6.93:26.5,
   Math.hypot(...minus11xy(c,u))*(Math.abs(theta)>1.92?.71:.412)/tan,
   Math.hypot(...minus11xy(c,v))*(Math.abs(theta)>1.92?.71:.412)/tan);
  const setback=r*tan;
  const X=c[0]-Math.cos(a1)*setback-Math.sin(a1)*sign*r,Y=c[1]-Math.sin(a1)*setback+Math.cos(a1)*sign*r;
  const n=Math.max(4,Math.ceil(Math.abs(theta)*r/.416));
  for(let j=0;j<=n;j++){
   let a=a1+theta*j/n;
   curve.push([X+Math.sin(a)*sign*r,Y-Math.cos(a)*sign*r])
  }
 }
 const path=[];
 for(let i=0;i<curve.length;i++){
  let p=curve[i],q=curve[i+1]||(closed?curve[0]:null);if(!q){path.push(p);break}
  let x=q[0]-p[0],y=q[1]-p[1],n=Math.ceil(Math.hypot(x,y)/.48);
  for(let j=0;j<n;j++)path.push([p[0]+j*x/n,p[1]+j*y/n])
 }
 const at=(p,i)=>p[closed?(i+p.length)%p.length:clamp(i,0,p.length-1)];
 const lane=path.map(([x,y],i)=>{
  const a=at(path,i-2),b=at(path,i+2),t=Math.atan2(b[1]-a[1],b[0]-a[0]);
  return [x+Math.sin(t)*offset,y-Math.cos(t)*offset]
 });
 const lengths=[0],samples=[];
 for(let i=0;i<lane.length;i++){
  const a=at(lane,i-2),b=at(lane,i+2),t=Math.atan2(b[1]-a[1],b[0]-a[0]);
  if(i)lengths.push(lengths[i-1]+Math.hypot(...minus11xy(lane[i],lane[i-1])));
  samples.push([...lane[i],t])
 }
 if(closed){lengths.push(lengths.at(-1)+Math.hypot(...minus11xy(lane[0],lane.at(-1))));samples.push(samples[0])}
 for(let i=0;i<lane.length;i++){
  let prev=at(samples,i-4),next=at(samples,i+4);
  let curva=angle11(next[2]-prev[2])/Math.max(.56,Math.hypot(...minus11xy(next,prev)));
  samples[i].push(clamp(curva,-.259,.259))
 }
 return {closed,length:lengths.at(-1),samples,lengths}
}
function laneSample11(path,s){
 const {lengths:a,samples:p,length:d}=path;
 s=path.closed?(s%d+d)%d:clamp(s,0,d);
 let i=0,k=a.length-1;
 while(k-i>1){let j=(i+k)>>1;if(a[j]<s)i=j;else k=j}
 const q=p[i],r=p[k],u=(s-a[i])/(a[k]-a[i]||1);
 return [q[0]+u*(r[0]-q[0]),q[1]+u*(r[1]-q[1]),q[2]+u*angle11(r[2]-q[2]),q[3]+u*(r[3]-q[3])]
}
function nearestLane11(l,x,y){
 let best=-1,r=Infinity;
 for(let i=0;i<l.samples.length;i++){
  let a=l.samples[i],d=(a[0]-x)**2+(a[1]-y)**2;
  if(d<r){best=i;r=d}
 }
 return [l.lengths[best],Math.sqrt(r)]
}
function snapLane11(c){
 const lane=roadLanes11[c.route11],[x,y,a,curve]=laneSample11(lane,c.m);
 c.x=x;c.y=y;c.angle=a;c.curve=curve;c.dir=Math.cos(a)>0?1:-1;
 c.turn=Math.atan(2.68*curve)
}
function makeTraffic11(){
 const way=highway11(103195121).filter(([x,y])=>x>=-679&&x<=-124&&y< -440).sort((a,b)=>a[0]-b[0]);
 if(way.length<14)return;
 const start=way.findIndex(p=>p[0]===-486.228),turn=way.findIndex(p=>p[0]===-299.73);
 const circuit=way.slice(start,turn+1).concat(highway11(658123472).slice(1),highway11(658123471).slice(-1),highway11(652600619).slice(1));
 roadLanes11.push(createLane11(way,false),createLane11(way.slice().reverse(),false),createLane11(circuit,true,1.56));
 coachBuild11();traffic7=[];
 function add(r,m,speed){
  const i=traffic7.length;
  const car={i,route11:r,speed,v:speed*.716,m,dist:i*.31,brake:false,turn:0,body:[0,1,2,3,4,2,5,1,0,3,1,6,1][i%13],color:[1,0,2,3,0,6,4,7,0,5,1,2][i%12]};
  snapLane11(car);traffic7.push(car)
 }
 for(let [i,[x,r]]of [[-392,0],[-346,0],[-313,0],[-299,1],[-352,1],[-563,0],[-604,1],[-524,1],[-475,0],[-411,1],[-243,1],[-163,0],[-639,0],[-222,0],[-182,1]].entries()){
  const l=roadLanes11[r],m=nearestLane11(l,x,center7(x))[0];add(r,m,4.97+i%5*.631)
 }
 const l=roadLanes11[2];
 l.merge11=nearestLane11(l,-468.45,-496.06)[0];l.mainIn11=nearestLane11(roadLanes11[0],-468.45,-496.06)[0];
 for(let [x,y]of [[-301,-503],[-321,-566],[-410,-546],[-453,-521],[-425,-491]]){
  let m=nearestLane11(l,x,y)[0];add(2,m,5.86+Math.cos(x)*.485)
 }
}
function trafficStop11(c,light){
 const forwardX=Math.cos(c.angle),forwardY=Math.sin(c.angle);
 const nearCross= Math.abs(c.y-center7(c.x))<4.22;
 let wait=Infinity;
 const gap=(cross7-c.x)*c.dir-(c.bus?1.923:0);
 if(nearCross&&gap>3.818&&gap<117&&(light!==0||people7.some(p=>p.crossing&&Math.abs(p.y-center7(p.x))<4.79)))wait=gap-4.584;
 const lane=roadLanes11[c.route11];
 if(c.route11===2){
  const toMerge=(lane.merge11-c.m+lane.length)%lane.length;
  if(toMerge>5.1&&toMerge<37){
   const sec=toMerge/Math.max(3.61,c.v);
   for(let other of (coach11.unit?traffic7.concat(coach11.unit):traffic7))if(other.route11===0||other.route11===4){
    let gap=other.bus?-468.45-other.x:lane.mainIn11-other.m;
    if(gap< -8.5||gap>72)continue;
    const eta=gap/Math.max(1.66,other.v);
    if(eta<sec+2.32&&eta> -2.48)wait=Math.min(wait,toMerge-10.311)
   }
  }
 }
 // Probe ahead along the line the front axle will actually traverse. This also lets vehicles
 // entering the main street yield to a car that has priority through the junction.
 const watch=[];
 function test(x,y,l,w,other=null){
  if(Math.abs(c.x-x)>22||Math.abs(c.y-y)>22)return;
  const u=(x-c.x)*forwardX+(y-c.y)*forwardY;
  if(u<.05)return;
  if(other&&Math.abs(angle11(other.angle-c.angle))>2.26)return;
  if(other&&c.route11===0&&other.route11===2&&Math.abs(angle11(c.angle-other.angle))>1.01)return;
  watch.push([x,y,l+(c.bus?1.868:0),w+(c.bus?.168:0),other])
 }
 for(let o of traffic7)if(o!==c)test(o.x,o.y,5.94,1.989,o);
 const coach=coach11.unit;
 if(coach&&coach!==c)test(coach.x,coach.y,7.845,2.181,coach);
 if(!c.player&&free7()&&!coach11.aboard){
  const px=cx,py=cy;
  test(px,py,drive11.active?5.59:ride10.bike?3.81:3.62,drive11.active?2.191:1.512)
 }
 for(let p of people7)test(p.x,p.y,3.44,1.366);
 if(watch.length){
  for(let i=1;i<=17&&i<wait+7;i++){
   let [x,y]=laneSample11(lane,c.m+i);
   for(let [a,b,l,w,o]of watch){
    const sq=(x-a)**2+(y-b)**2;
    if(sq>w*w)continue;
    const along=(a-x)*forwardX+(b-y)*forwardY;
    if(o&&c.route11!==2&&o.route11===2&&Math.abs(angle11(c.angle-o.angle))>.45&&o.v<.27)continue;
    wait=Math.min(wait,i+Math.max(-.4,along)-l)
   }
  }
 }
 return wait
}
function trafficTick11(dt,light){
 for(let c of traffic7){
  const lane=roadLanes11[c.route11];
  if(!lane)continue;
  let wait=trafficStop11(c,light);
  const curve=Math.max(Math.abs(c.curve),Math.abs(laneSample11(lane,c.m+4.5)[3]));
  let target=Math.min(c.speed*(1.-climate10.wet*.18),Math.sqrt(2.31/Math.max(curve,.001)),Math.sqrt(Math.max(0,4.812*wait)));
  let v=c.v+clamp(target-c.v,-3.61*dt,1.815*dt);
  const distance=Math.min(v*dt,Math.max(0,wait));
  c.brake=target<v-.216||wait<.54;c.v=distance/Math.max(.00001,dt);c.dist+=distance;
  c.m+=distance;
  if(c.m>=lane.length){
   if(lane.closed)c.m-=lane.length;
   else{
    const p=lane.samples[0];
    if((!coach11.unit||Math.hypot(coach11.unit.x-p[0],coach11.unit.y-p[1])>11)&&!traffic7.some(o=>o!==c&&o.route11===c.route11&&Math.hypot(o.x-p[0],o.y-p[1])<9.43)&&(!free7()||Math.hypot(cx-p[0],cy-p[1])>9)){
     c.m=0;c.v=c.speed*.51
    }else{c.m=lane.length;c.v=0}
   }
  }
  snapLane11(c)
 }
}
function hitsCar11(x,y,padding){
 if(!live7)return false;
 const b=coach11.unit;
 if(b&&!coach11.aboard){
  const u=x-b.x,v=y-b.y,c=Math.cos(b.angle),s=Math.sin(b.angle);
  if(Math.abs(u*c+v*s)<4.07+padding&&Math.abs(v*c-u*s)<1.174+padding)return true
 }
 for(let c of traffic7){
  const u=x-c.x,v=y-c.y;
  if(Math.abs(u)>4.41||Math.abs(v)>4.41)continue;
  const a=Math.cos(c.angle),b=Math.sin(c.angle);
  const shape=FLEET11.units[3*c.body];
  if(Math.abs(u*a+v*b)<shape.length*.5+.049+padding&&Math.abs(v*a-u*b)<shape.width*.5+.023+padding)return true
 }
 return false
}

// The playable section follows OSM way 103195121. The 2 service sign in 220959
// and both directions of the public timetable establish order, not exact kerbs.
// Stop 1 is a projection of the hotel onto the mapped street, stop 2 uses the
// pair of mapped bus stops. Stations are projections in metres, not lat/lon.
const coach11={
 names:['锰矿','鹤岭大厦','运输部'],stops:[],boards:[],unit:null,
 aboard:false,request:false,view:0,pan:0,tilt:0,trip:0,pending:null
};
const smoothCoach11=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function coachWindow11(b,l,w,h){
 const u=Math.cos(b.angle),v=Math.sin(b.angle),m=Math.cos(b.grade),n=Math.sin(b.grade);
 const a=m*l-n*h;
 return [b.x+a*u-w*v,b.y+a*v+w*u,b.z+n*l+m*h]
}
function coachGrade11(b){
 const f=Math.cos(b.angle),g=Math.sin(b.angle);
 const level=t=>(surface7(b.x+f*t+g*.929,b.y+g*t-f*.929)[0]+surface7(b.x+f*t-g*.929,b.y+g*t+f*.929)[0])*.5;
 const a=level(-2.275),z=level(1.98);
 b.grade=Math.atan((z-a)/4.255);
 b.z=a+2.275*Math.tan(b.grade)+.012;
}
function coachBuild11(){
 const s=coach11;
 if(s.stops.length)return;
 const way=highway11(103195121).filter(([x,y])=>x>=-832&&x<=-25&&y< -392).sort((a,b)=>a[0]-b[0]);
 for(let d of [1,-1]){
  const route=d===1?3:4,lane=roadLanes11[route]=createLane11(d>0?way.slice().reverse():way,false,1.696);
  for(let [i,[X,Y]]of [[-124.45,-484.15],[-320,-486.1],d>0?[-796.1885,-465.2527]:[-816.7565,-453.3972]].entries()){
   const m=nearestLane11(lane,X,Y)[0]-3.16;
   const [x,y,a]=laneSample11(lane,m);
   const curb=(u,r)=>[x+u*Math.cos(a)+r*Math.sin(a),y+u*Math.sin(a)-r*Math.cos(a)];
   let foot;
   for(let r of [2.97,2.58,3.31,3.73,2.29,4.17]){
    for(let u of [3.158,2.761,3.727,2.21,4.09,.1,-.4,-1.31]){
     const [X,Y]=curb(u,r);
     if(!blocked7(X,Y,.451)){foot=[X,Y];break}
    }
    if(foot)break
   }
   const stop={i,d,m,a,x,y,route,foot:foot||curb(3.16,2.9)};
   s.stops.push(stop);
   if(i===1||i===2&&d<0){
    const type=i===2?2:d>0?0:1;
    for(const [u,r] of [[4.88,3.378],[4.76,3.144],[5.14,2.946],[1.287,3.23],[5.76,3.747],[5.87,2.887]]){
     const [x,y]=curb(u,r);
     if(blocked7(x,y,.591)||Math.hypot(x-stop.foot[0],y-stop.foot[1])<1.2)continue;
     const z=surface7(x,y)[0],ang=a+PI*.5;
     s.boards.push([x,y,z,ang,type]);stop.sign=[x,y];
     const corners=[[-.1,-.522],[.1,-.522],[.1,.522],[-.1,.522]].map(([q,v])=>[x+q*Math.cos(ang)-v*Math.sin(ang),y+q*Math.sin(ang)+v*Math.cos(ang)]);
     obstacle7([corners]);break
    }
   }
  }
 }
}
function coachStop11(i,d){return coach11.stops.find(s=>s.i===i&&s.d===d)}
function coachNear11(){
 if(!walking||deck11.intro||rail8()||motionMode11()!=='walk'||excursion11.on||!coach11.stops.length)return null;
 if(Math.hypot(cx+124.45,cy+490)<5.41)return coachStop11(0,1);
 let best=null,r=4.58;
 for(let s of coach11.stops){
  if(s.i+s.d<0||s.i+s.d>2)continue;
  const [x,y]=s.foot,[a,b]=s.sign||s.foot;
  let u=Math.min(Math.hypot(cx-x,cy-y),Math.hypot(cx-a,cy-b));
  if(u<r){best=s;r=u}
 }
 return best
}
function coachBusy11(s){
 return traffic7.some(o=>{
  const u=o.x-s.x,v=o.y-s.y;
  return Math.abs(u*Math.cos(s.a)+v*Math.sin(s.a))<7.53&&Math.abs(v*Math.cos(s.a)-u*Math.sin(s.a))<2.31
 })
}
function coachBegin11(s){
 if(!s||coach11.aboard)return;
 if(!live7)$('live7').click();
 if(!$('showB').checked)$('showB').click();
 if(coachBusy11(s)){
  coach11.pending=s;toast11('前车驶离后上车　K 取消候车');return
 }
 idleRide11();selectRoute11(null);popup11('');
 const b={route11:s.route,bus:true,m:s.m,v:0,dist:0,speed:8.7,brake:true,turn:0,stop:s,to:coachStop11(s.i+s.d,s.d),
  state:'boarding',age:0,door:0,wiper:0,arm:0,pitch:0,bank:0};
 snapLane11(b);coachGrade11(b);
 Object.assign(coach11,{unit:b,aboard:true,pending:null,request:false,trip:0,previous:rig11.third,view:0,pan:0,tilt:0});
 rig11.third=false;rig11.frame=null;rig11.orbit=rig11.air=rig11.vertical=0;rig11.zoom=1;
 ride10.blocked=false;span=82;coachCamera11();hud11(true);redraw(true)
}
function coachClear11(){
 const s=coach11;
 if(s.aboard){rig11.third=s.previous;ride10.v=0}
 Object.assign(s,{aboard:false,request:false,unit:null,pending:null})
}
function coachLeave11(){
 const s=coach11,b=s.unit;
 if(!s.aboard||!b)return;
 const at=b.stop;
 s.aboard=false;s.request=false;s.pending=null;
 b.state='exchange';b.age=.82;b.door=1;
 rig11.third=s.previous;rig11.zoom=1;rig11.suspension=null;
 const [x,y]=at.foot;
 const next=coachStop11(at.i,-at.d),terminal=!b.to;
 const aim=terminal&&at.i===2?Math.atan2(next.foot[1]-y,next.foot[0]-x):b.angle+1.071;
 const landed=placeFree11(x,y,aim,.05);
 if(!landed){cx=x;cy=y;cz=surface7(cx,cy)[0]+1.66;heading=aim;elev=.03}
 start10(false);ride10.odometer=s.trip;
 // open6 resets the player. Keep the vehicle running after getting off.
 s.unit=b;
 toast11(s.names[at.i]+' 到站'+(terminal&&at.i===2?'　沿街前行约 23 米可坐返程车':''));
 hud11(true);redraw(true)
}
function coachAction11(){
 const s=coach11,b=s.unit;
 if(s.pending){s.pending=null;toast11('已取消候车');return}
 if(!s.aboard)return coachBegin11(coachNear11());
 if(['boarding','exchange'].includes(b.state)&&b.door>.68||b.state==='boarding'&&b.age<.65)return coachLeave11();
 if(!b.to)return;
 s.request=!s.request;toast11(s.request?'已按铃　'+s.names[b.to.i]+' 下车':'已取消下车');
 coachBell11()
}
function coachContext11(){
 const s=coach11,b=s.unit;
 if(s.pending)return {label:'候车中 · 取消　K',key:'k',action:coachAction11};
 if(s.aboard){
  const stop=b.state==='exchange'||b.state==='boarding';
  return {label:(stop?'本站下车':!b.to?'终点站':s.request?'取消下车':'下站按铃')+'　K',key:'k',action:coachAction11}
 }
 const q=coachNear11();
 return !q?null:{label:'2 路 · 往'+s.names[q.d>0?2:0]+'　K',key:'k',action:coachAction11}
}
function coachBell11(){
 if(typeof busTone11==='function')busTone11()
}
function coachToggle11(){
 const s=coach11;
 s.view=(s.view+1)%3;s.pan=0;s.tilt=0;rig11.zoom=1;coachCamera11();redraw(true)
}
function coachCamera11(){
 const s=coach11,b=s.unit;if(!s.aboard)return;
 const side=s.view===1;
 let x=side?.824:1.303,y=side?-.247:-.194,z=side?1.684:1.898;
 let a=side?-1.336:-.084,h=side?.016:.023;
 if(s.view===2){
  const yaw=b.angle+s.pan-.332,boom=10.04;
  const z0=2.52+boom*Math.sin(.226+s.tilt);
  let d=boom;
  for(let j=5.18;j<=boom;j+=.42){
   const X=b.x-Math.cos(yaw)*j,Y=b.y-Math.sin(yaw)*j;
   if(blocked7(X,Y,.13)&&surface7(X,Y)[0]+2<b.z+z0){
    d=Math.max(5.34,j-.44);break
   }
  }
  cx=b.x-Math.cos(yaw)*d;cy=b.y-Math.sin(yaw)*d;cz=Math.max(surface7(cx,cy)[0]+1.14,b.z+z0);
  heading=yaw;elev=Math.atan2(cz-b.z-1.51,d+1.14);return
 }
 // Board at the front threshold. Follow the aisle without crossing the driver's partition.
 if(b.state==='boarding'&&s.view===0&&b.age<3.12&&Math.abs(s.pan)<.15){
  const f=smoothCoach11((b.age-.688)/1.201),g=smoothCoach11((b.age-1.68)/1.427);
  x=3.128-(3.128-x)*g;
  y=-2.952+2.49*f+.268*g;
  z=1.804+.266*f-.221*g+.031*Math.sin(f*PI*4);
  a=1.63+.829*f-2.543*g;h=.092+.183*Math.sin(f*PI)-.069*g
 }
 const shake=Math.min(1,b.v/6);
 [cx,cy,cz]=coachWindow11(b,x,y+b.bank*.21,z+.005*shake*Math.sin(b.dist*1.828));
 heading=b.angle+a+s.pan;
 elev=clamp(h+s.tilt-b.grade*Math.cos(a+s.pan)+b.pitch,-1.26,1.24)
}
function coachTick11(dt,light){
 const s=coach11;
 if(s.pending){
  let q=coachNear11();if(q!==s.pending)s.pending=null;
  else if(!coachBusy11(q))coachBegin11(q)
 }
 const b=s.unit;if(!b)return;
 b.age+=dt;
 const rain=climate10.rain;
 if(rain>.075||b.wiper>0){
  b.wiper+=dt*(.403+.354*rain);
  if(b.wiper>=1)b.wiper=rain>.075?b.wiper-1:0;
  b.arm=1.367*(.5-.5*Math.cos(2*PI*b.wiper))
 }
 if(b.state==='cruise'){
  const road=roadLanes11[b.route11],remain=(b.to?b.to.m:road.length)-b.m;
  const yieldAt=trafficStop11(b,light);
  const stop=Math.min(remain,yieldAt);
  const bend=Math.max(...[0,4,9,15].map(d=>Math.abs(laneSample11(road,b.m+d)[3])));
  const target=Math.min(b.speed*(1-.135*climate10.wet),Math.sqrt(1.815/Math.max(.001,bend)),Math.sqrt(3.251*Math.max(0,stop)));
  const old=b.v;
  const speed=old+clamp(target-old,-2.357*dt,1.408*dt);
  const delta=Math.min(speed*dt,Math.max(0,stop));
  b.v=delta/Math.max(dt,.00001);b.brake=target<old-.187||stop<.616;
  b.pitch=mix11(b.pitch,(old-b.v)/dt*.0058,3.48,dt);
  b.bank=mix11(b.bank,clamp(-b.v*b.v*b.curve*.012,-.043,.043),4.77,dt);
  b.m+=delta;b.dist+=delta;s.trip+=delta;
  snapLane11(b);coachGrade11(b);
  if(remain-delta<.014){
   if(!b.to){s.unit=null;return}
   b.stop=b.to;b.to=coachStop11(b.stop.i+b.stop.d,b.stop.d);
   b.state='exchange';b.age=0;b.brake=true;b.v=0;coachBell11()
  }
 }else{
  const duration=b.state==='boarding'?4.638:4.938;
  b.door=smoothCoach11(b.age/.732)*(1-smoothCoach11((b.age-duration+.957)/.897));
  b.pitch=mix11(b.pitch,0,5.1,dt);b.bank=mix11(b.bank,0,5.1,dt);
  if(s.aboard&&b.state==='exchange'&&b.age>(s.request?1.11:2.083)&&(!b.to||s.request)){coachLeave11();return}
  if(b.age>duration){b.state='cruise';b.age=0;b.door=0}
 }
 if(s.aboard){ride10.v=b.v;ride10.odometer=s.trip;coachCamera11()}
}

// Walkable lattice, 0.5 m per edge. Keep pedestrians on the apron or the campus path.
const center7=x=>-486.86+.06*(x+336);
const cross7=-369, people7=[];
function plan7(from,to){
 let [a,b]=from.map(x=>Math.round(x*2)),[u,v]=to.map(x=>Math.round(x*2));
 let start=a*65536+b,end=u*65536+v,g=new Map([[start,0]]),back=new Map(),open=[[a,b,0]],done=new Set();
 let xmin=Math.min(a,u)-20,xmax=Math.max(a,u)+20,ymin=Math.min(b,v)-14,ymax=Math.max(b,v)+14;
 const walk=(x,y)=>x>=xmin&&x<=xmax&&y>=ymin&&y<=ymax&&(a>0||y/2<=center7(x/2)-5||Math.abs(x/2-cross7)<1.25||y/2>=center7(x/2)+5)&&!blocked7(x*.5,y*.5,.27);
 if(!walk(a,b)||!walk(u,v))return [];
 while(open.length&&done.size<11000){
  let j=0;for(let i=1;i<open.length;i++)if(open[i][2]<open[j][2])j=i;
  let [x,y]=open[j],tail=open.pop();if(j<open.length)open[j]=tail;
  let id=x*65536+y;if(done.has(id))continue;done.add(id);
  if(id===end){
   let route=[[u/2,v/2]];while(id!==start){let p=back.get(id);route.push([p[0]/2,p[1]/2]);id=p[0]*65536+p[1]}return route.reverse()
  }
  for(let [dx,dy]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){
   let i=x+dx,k=y+dy,node=i*65536+k,c=g.get(id)+Math.hypot(dx,dy);
   if(done.has(node)||c>=(g.get(node)??Infinity)||!walk(i,k)||dx&&dy&&(!walk(i,y)||!walk(x,k)))continue;
   if(Math.abs(surface7(i/2,k/2)[0]-surface7(x/2,y/2)[0])>.4)continue;
   back.set(node,[x,y]);g.set(node,c);open.push([i,k,c+Math.hypot(u-i,v-k)])
  }
 }
 return []
}
function populate7(){
 for(let [i,[x,y,X,Y]]of [
  [-361,-500,-311,-500],[-312,-492,-355,-494],[-347,-500,-338,-502],[-326,-500,-353,-500],
  [-369,-496,-369,-482],[-341,-493,-315,-492],[-320,-492,-365,-494],
  [130,-1035,130,-1003],[129,-1008,129,-1036],[131,-1031,131,-1004],
  [113,-1009,113,-1030],[124,-1028,116,-1011],
  [-308,-600,-308,-635],[-304,-577,-260,-576],[-267,-589,-255,-598],
  [-612,-353,-600,-314],[-576,-339,-559,-344],[-564,-343,-562,-377],
  [-422,-495,-405,-494],[-408,-496,-427,-495],[-321,-476,-287,-475],
  [-337,-475,-368,-476],[-281,-483,-319,-482],
  [-448,-482,-417,-480],[-436,-495,-476,-499],
  [-628,-487,-664,-487],[-755,-496,-738,-496],[-401,-474,-380,-475],
  [-317,-492,-356,-492],[-349,-477,-339,-471],
  [-176,-468,-151,-469],[117,-428,117,-403],[162,-478,162,-447],
  ...DISTRICT11.stroll.filter(([x,y,X,Y],j)=>j%3!==2&&Math.max(Math.abs(x-X),Math.abs(y-Y))<31)
 ].entries()){
  const route=plan7([x,y],[X,Y]);if(route.length<2)continue;
  const j=Math.floor((i===4?0:(i*.353+.16)%1)*(route.length-1));
  let [px,py]=route[j];if(i>11&&people7.some(p=>Math.hypot(p.x-px,p.y-py)<1.75))continue;people7.push({route,i,crossing:i===4,j:j+1,x:px,y:py,dir:1,speed:.91+.125*(i%5),angle:Math.atan2(route[j+1][1]-py,route[j+1][0]-px),s:i,wait:0})
 }
 // Keep the old sleepers clear. Residents walk on the access lane or opposite pavement.
 for(let [i,line] of [[-41,-39.14,-9,-39.14],[3,-39.14,43,-39.14],[62,-39.4,38,-39.35],
   [47.2,-7.367,17,-7.36],[-6.3,-7.53,13.126,-7.42],[71.38,31.52,74.43,55.71],
   [74.26,102.67,74.13,78.12]].entries()){
  let a=stationLocal11(...line),b=stationLocal11(...line.slice(2));if(!clearSpan11(a,b))continue;
  const len=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])*1.8),j=Math.trunc((i*.327+.23)%1*len);
  const route=Array.from({length:len+1},(_,k)=>[a[0]+(b[0]-a[0])*k/len,a[1]+(b[1]-a[1])*k/len]);
  people7.push({route,i:137+i,crossing:false,j:j+1,x:route[j][0],y:route[j][1],dir:1,speed:.92+i%3*.103,angle:Math.atan2(b[1]-a[1],b[0]-a[0]),s:i,wait:0})
 }
 runners11();makeTraffic11();
}
function signal7(){let t=sec7%32;return t<14?0:t<17?1:t<19?2:t<29?3:2}
function update7(dt){
 let light=signal7(),canCross=light===3&&(!coach11.unit||Math.abs(coach11.unit.x-cross7)>6.18)&&!traffic7.some(c=>Math.abs(c.x-cross7)<3.6&&Math.abs(c.y-center7(c.x))<4.18);
 for(let p of people7){
  const range=(cx-p.x)**2+(cy-p.y)**2;
  if(range>165*165)continue;
  if(range>87*87){
   p.slow11=(p.slow11||0)+dt;
   if(p.slow11<.11)continue
  }
  let frameDt=dt+(p.slow11>0?Math.max(0,p.slow11-dt):0);p.slow11=0;
  p.yaw11=(p.yaw11??p.angle)+angle11(p.angle-(p.yaw11??p.angle))*(1.-Math.exp(-dt*9.1));
  p.stride11=mix11(p.stride11??1,p.walk11?1:0,9.32,dt);
  p.walk11=false;
  if(p.jog){runnerPose11(p,frameDt);continue}
  p.wait-=frameDt;if(p.wait>0)continue;
  let [x,y]=p.route[p.j],d=Math.hypot(x-p.x,y-p.y),mid=center7(p.x);
  if(p.crossing&&Math.abs(p.y-mid)>=4.7&&Math.abs(y-mid)<5&&!canCross)continue;
  if(free7()&&!coach11.aboard&&Math.hypot(cx-x,cy-y)<.65)continue;
  if(p.i>=12&&live7&&traffic7.some(c=>(c.x-x)**2+(c.y-y)**2<5.11))continue;
  let h=Math.min(p.speed*(1+.179*climate10.rain)*frameDt,d);if(d>0){p.walk11=true;p.angle=Math.atan2(y-p.y,x-p.x);p.x+=h*(x-p.x)/d;p.y+=h*(y-p.y)/d;p.s+=h}
  if(d<=h+.00001){
   if(p.j===p.route.length-1||p.j===0){p.dir*=-1;p.wait=1.2+.47*(p.i%5)}
   p.j+=p.dir
  }
 }
 trafficTick11(dt,light);
 coachTick11(dt,light)
}
let last7=0,lastClock7=0,frames7=0,stamp7=0;
function animate7(t){
 requestAnimationFrame(animate7);
 if(ready){soundTick11();hud11()}
 if(budget11.on)adaptFrames11(t);
 if(!ready||optics11.busy||document.hidden||document.querySelector('dialog[open]')){last7=t;return}
 if(optics11.locked&&walking&&!deck11.intro){
  const dt=Math.min(.12,(t-last7)*.001);last7=t;
  if(dt>0)viewTick11(dt);
  if(!drive11.active&&!ride10.bike&&!rig11.drone&&keys5.size)rideTick10(dt);
  return
 }
 if(!stamp7)stamp7=t;
 if(t-stamp7>=1200){$('fps7').textContent=frames7>6?Math.round(frames7*1000/(t-stamp7))+' fps':'';frames7=0;stamp7=t}
 // Keep simulation time separate from the display cadence. Rounding the
 // elapsed interval every tick used to cap 144 Hz screens at 48 fps.
 if(t<=last7)return;
 const rate=budget11.cap||[30,60,60][quality7],period=1000/rate;
 if(t+.55<budget11.next)return;
 budget11.next=(t-budget11.next>period*.87?t:budget11.next)+period;
 const dt=Math.min(.16,(t-last7)*.001);last7=t;weatherTick10(dt);if(deck11.intro)titleTick11(dt);else{viewTick11(dt);rideTick10(dt);matchTick11(dt);hoopTick11(dt);suspension11(dt)}
 if(auto7&&t-lastClock7>240){minutes7=(minutes7+Math.min(.45,(t-lastClock7)*.001)*7.5)%1440;lastClock7=t;time7()}
 if(live7&&walking&&cx< -738&&cx> -4561){
  trainClock11+=dt;
  if(Math.abs(cx+2141)<1571)redraw()
 }
 if(live7&&span<218&&!rail8()&&(Math.abs(cx+269)<719&&Math.abs(cy+533)<778||Math.hypot(cx-741,cy+866)<290||Math.hypot(cx+1307,cy+513)<310)){
  sec7+=dt;update7(dt);redraw()
 }else if(weather7===2&&walking){sec7+=dt;redraw()}
}

let boot7,wg7=null,want7=false,load7=false,fail7='',active7=false;
function failGPU7(error){
 if(fail7)return;
 fail7=String(error);console.warn(fail7);$('backend7').title=fail7;$('backend7').textContent='WebGL';$('backend7').disabled=true;
 want7=false;$('wg7').hidden=true;redraw(true)
}
async function switch7(){
 if(load7||fail7)return;
 want7=!want7;
 if(want7&&!wg7){
  load7=true;$('backend7').textContent='载入中';
  try{wg7=await boot7()}catch(e){failGPU7(e)}
  load7=false
 }
 redraw(true)
}
$('backend7').onclick=switch7;
let quality7=2,traffic7=[],weather7=0,minutes7=900,auto7=false,live7=true,sec7=0;
$('land7').onclick=start7;
$('quality7').onchange=e=>{ultra11=false;quality7=e.target.selectedIndex;refreshBudget11();resize();e.target.blur()};
$('weather7').onchange=e=>{weather7=e.target.selectedIndex;redraw(true);e.target.blur()};
function time7(){
 $('hour7').value=minutes7;
 $('time7').value=[Math.floor(minutes7/60),Math.floor(minutes7%60)].map(n=>String(n).padStart(2,'0')).join(':');
 redraw(true)
}
$('hour7').oninput=e=>{minutes7=+e.target.value;time7()};
$('hour7').onchange=e=>e.target.blur();
$('cycle7').onclick=()=>{$('cycle7').classList.toggle('on',auto7=!auto7)};
$('live7').onclick=()=>{if(coach11.aboard||coach11.pending){toast11('下车后可关闭车流');return}$('live7').classList.toggle('on',live7=!live7);redraw(true)};

function inspect7(){if(ready&&walking&&!deck11.intro)openStory11()}
$('interact7').onclick=inspect7;
window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT'].includes(e.target.tagName))inspect7()});

function toggleFrame7(){
 document.body.classList.toggle('frame7');
 requestAnimationFrame(resize)
}
$('full7').onclick=$('leave7').onclick=toggleFrame7;
window.addEventListener('keydown',e=>{
 if(!e.repeat&&e.key.toLowerCase()==='f'&&!document.querySelector('dialog[open]')&&!['INPUT','SELECT'].includes(e.target.tagName))toggleFrame7()
});

function move5(f,r=0){
 if(coach11.aboard)return;
 const x=cx+f*Math.cos(heading)+r*Math.sin(heading),y=cy+f*Math.sin(heading)-r*Math.cos(heading);
 if(free7())return roam7(x-cx,y-cy);if(fly8.has(spot6)){const [xx,yy]=SIX.poses[spot6];if(Math.hypot(x-xx,y-yy)<38){cx=x;cy=y;redraw(true)}return}if(spot6){const [u,v,h]=SIX.poses[spot6];if(Math.hypot(x-u,y-v)<(h-ground(u,v)>5?12:4.6)){cx=x;cy=y;cz=h+(h-ground(u,v)>5?0:ground(x,y)-ground(u,v));redraw(true)}return}
 const d=Math.abs(x+97);
 if(y>=-540&&y<=-494.5&&d<14.1&&(y> -497||y< -535||d<2.38||d>9.95)){cx=x;cy=y;cz=9.02+(d>11.8?.04:0);redraw(true)}
}
const keys5=new Set();
let stamp5=0;
function go5(t){
 if(free7()||rig11.drone){stamp5=0;return}if(!walking||!keys5.size||document.querySelector('dialog[open]')){keys5.clear();stamp5=0;return}
 const dt=stamp5?Math.min(.13,(t-stamp5)*.001):.04;stamp5=t;
 const k=n=>keys5.has(n)?1:0;
 move5((k('w')-k('s'))*dt*4,(k('d')-k('a'))*dt*3);requestAnimationFrame(go5);
}
window.addEventListener('keyup',e=>keys5.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>keys5.clear());
for(let [id,dir]of [['ahead',1],['reverse',-1]])$(id).onclick=()=>move5(dir*1.4);

// Weather targets are independent of the display frame rate.
const climate10={cloud:0,rain:0,mist:0,wind:.34,wet:0,clock:0,next:0};
const settings10=[[0,0,0,.34],[.87,0,.08,.48],[.98,.78,.19,.68],[.57,0,.91,.1],[.904,.277,.047,.214],[1,1,.53,.92]];
const target10={...climate10};
function setClimate10(i){
 weather7=i;$('weather7').selectedIndex=i;
 [target10.cloud,target10.rain,target10.mist,target10.wind]=settings10[i];
 for(const k of ['wind','rain','mist']){$(k+'10').value=Math.round(target10[k]*100);$(k+'V10').value=$(k+'10').value+'%'}
 redraw(true)
}
$('weather7').onchange=e=>{setClimate10(e.target.selectedIndex);$('preset10').selectedIndex=0;e.target.blur()};
for(let k of ['wind','rain','mist'])$(k+'10').oninput=e=>{
 target10[k]=Number(e.target.value)/100;$(k+'V10').value=e.target.value+'%';
 target10.cloud=Math.max(target10.rain*.94,target10.mist*.54,settings10[weather7][0]);
 $('preset10').selectedIndex=0;redraw(true)
};
$('preset10').onchange=e=>{
 const i=e.target.selectedIndex;if(i){const sun=itsSun11();minutes7=Math.round([0,sun.sunrise+34,sun.noon+63,sun.sunset-9,sun.sunset+108][i]);setClimate10([0,3,0,4,2][i]);time7()}e.target.blur()
};
$('weatherBtn10').onclick=()=>{$('climate10').hidden=!$('climate10').hidden};
$('close10').onclick=()=>{$('climate10').hidden=true};
$('auto10').onchange=()=>climate10.next=0;
const wetness11=r=>Math.min(1,1-Math.exp(-5.638*r)+.051*r);
function weatherTick10(dt){
 let q=climate10,dirty10=false;
 q.clock+=dt;q.next+=dt;
 if($('auto10').checked&&q.next>60){q.next=0;setClimate10([1,4,5,0,2,3][weather7]);$('preset10').selectedIndex=0}
 target10.wet=wetness11(q.rain);
 for(let k of ['cloud','rain','mist','wind','wet']){
  let gap=target10[k]-q[k];
  if(Math.abs(gap)<.002){q[k]=target10[k];continue}
  q[k]+=gap*(1-Math.exp(-dt*(k==='wet'&&gap<0?.075:1.18)));dirty10=true
 }
 if(dirty10||walking&&(q.rain>.01||q.wind>.01&&q.clock-lastAir10>.13)){lastAir10=q.clock;redraw()}
}
let lastAir10=0;
const ride10={motor:false,bike:false,v:0,steer:0,odometer:0,phase:0,joyX:0,joyY:0,boost:false,brake:false,blocked:false};
const spots10={
 row10:['沿街商铺','tower',-359.8,-491.32,.35,-.09],
 arcade10:['湘锰小学 · 外廊','school',-609,-300,-.181,-.226],
 clinic10:['湘鹤医院 · 门诊','hospital',-254,-585,-1.58,-.071],
 flats10:['红旗片区 · 阳台','hongqi',162.5,-421,2.314,-.03],
 brick10:['老式红窗楼 · 类型参照','hospital',-305,-600,3.7,-.15],
 commune10:['果沙塘 · 院巷','guosha',-199,-297,-1.823,-.03],
 white10:['白冲 · 家属楼','baichong',-127,-721,-1.83,-.032],
 lane10:['跃进 · 巷口','yuejin',-581,-594,-3.041,-.028],
 south10:['万顺沿街 · 门店','tower',-408,-480,-1.85,-.194]
};
for(let [k,[name,loc,x,y,a,b]]of Object.entries(spots10)){
 loc6[k]=loc;SIX.poses[k]=[x,y,0,a,b,17.5];$('spawn10').add(new Option(name,k))
}
function start10(bike,motor=false){
 if(coach11.aboard)return;
 if(drive11.active||rig11.drone)return mode11(motor?'moped':bike?'cycle':'walk');
 if(!free7()){
  if(!walking&&!$('spawn10').value)start7();
  else open6($('spawn10').value||'row10')
 }
 if(!free7())return;
 rig11.bearing=rig11.facing=heading;
 ride10.pull13=0;ride10.motor=!!(bike&&motor);ride10.bike=bike;ride10.steer=0;ride10.v=0;ride10.phase=0;
 cz=surface7(cx,cy)[0]+(ride10.motor?1.502:bike?1.43:1.66);
 if(bike){elev=ride10.motor?.231:.155;if(spot6==='row10'&&ride10.odometer<.1)heading=.060;}else if(spot6==='standTop11')elev=.167;else if(spot6==='gStone11')elev=.239;else if(spot6==='bus11')elev=.137;else elev=Math.min(.08,elev);
 $('switch10').textContent=bike?'下车 B':'骑车 B';
 $('help10').textContent=ride10.motor?'W 加油 · A/D 转向 · S 减速 · 空格刹车':bike?'W 踩踏 · A/D 转向 · S 减速 · 空格刹车':'WASD 行走 · Shift 快走 · 拖动环看';
 $('walk10').classList.toggle('active',!bike);$('ride10').classList.toggle('active',bike);
 redraw(true)
}
function reset10(){
 motionReset11();
 Object.assign(ride10,{motor:false,bike:false,v:0,steer:0,joyX:0,joyY:0,odometer:0,phase:0,brake:false,boost:false});
 $('walk10').classList.remove('active');$('ride10').classList.remove('active');
 $('switch10').textContent='骑车 B';$('help10').textContent='WASD 行走 · Shift 快走 · 拖动环看'
}
$('spawn10').onchange=e=>{let b=ride10.bike;if(e.target.value){open6(e.target.value);start10(b)}e.target.blur()};
$('walk10').onclick=()=>start10(false);$('ride10').onclick=()=>start10(true);
$('switch10').onclick=()=>start10(!ride10.bike);$('out10').onclick=backToMap7;
$('switch10').addEventListener('click',()=> $('switch10').blur());
document.addEventListener('visibilitychange',()=>{if(document.hidden){keys5.clear();ride10.v=0;resetJoy10()}});
window.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(e.key.toLowerCase()==='b'&&!e.repeat){e.preventDefault();start10(!ride10.bike)}
 if(!free7())return;
 if(e.key==='Shift')ride10.boost=true;
 if(e.code==='Space'){ride10.brake=true;e.preventDefault()}
});
window.addEventListener('keyup',e=>{if(e.key==='Shift')ride10.boost=false;if(e.code==='Space')ride10.brake=false});
const joy10=$('stick10');
function resetJoy10(){ride10.joyX=ride10.joyY=0;joy10.firstChild.style.transform=''}
function joystick10(e){
 const r=joy10.getBoundingClientRect(),a=e.clientX-r.left-55,b=e.clientY-r.top-55,d=Math.max(37,Math.hypot(a,b));
 ride10.joyX=a/d;ride10.joyY=-b/d;
 joy10.firstChild.style.transform='translate('+37*a/d+'px,'+37*b/d+'px)'
}
joy10.onpointerdown=e=>{joy10.setPointerCapture(e.pointerId);joystick10(e)};
joy10.onpointermove=e=>{if(joy10.hasPointerCapture(e.pointerId))joystick10(e)};
joy10.onlostpointercapture=resetJoy10;
window.addEventListener('blur',()=>{resetJoy10();ride10.v=0;ride10.brake=ride10.boost=false});
function rideTick10(dt){
 if(coach11.aboard)return;
 if(!free7()||dt<=0)return;
 let r=ride10;
 let f=clamp(+keys5.has('w')-keys5.has('s')+r.joyY,-1,1),side=clamp(+keys5.has('d')-keys5.has('a')+r.joyX,-1,1);
 if(excursion11.on){
  if(f||side||r.brake)endTrip11('',r.brake);else{autoRide11(dt);return}
 }
 if(drive11.active){driveTick11(dt,f,side);return}
 const x=cx,y=cy,bike=r.bike,base=surface7(cx,cy)[0];r.blocked=false;
 if(bike){
  const wet=climate10.wet;
  const slope=clamp(surface7(cx+Math.cos(heading),cy+Math.sin(heading))[0]-base,-.22,.22);
  let accel=f>0?(r.motor?3.26:2.45)*f:0;
  if(!f&&!r.v)r.steer=side;
  r.v=clamp(r.v+dt*(accel-.18-(r.motor?.024:.039)*r.v*r.v-.14*wet-6.1*slope*(r.v>.2||f>0)-(r.brake?(r.motor?8.3:7.6):f<0?-4.9*f:0)*(1-.22*wet)),0,r.motor?11.11:8.6);
  r.steer+=(side-r.steer)*(1-Math.exp(-dt*6.4));
  heading-=r.steer*dt*(r.v<.32?.83:Math.min(r.motor?1.065:1.27,r.v*.52));
  if(f<0&&r.v===0&&r.brake===false&&r.joyY===0&&keys5.has('s')&&r.boost){
   let a=cx-.81*dt*Math.cos(heading),b=cy-.81*dt*Math.sin(heading);
   if(!blocked7(a,b,.38)&&!hitsCar11(a,b,.36)&&Math.abs(surface7(a,b)[0]-base)<.21){cx=a;cy=b}
  }
  let step=r.v*dt,n=Math.max(1,Math.ceil(step/.11)),u=Math.cos(heading),v=Math.sin(heading);
  for(let i=0;i<n&&step>0;i++){
   let a=cx+u*step/n,b=cy+v*step/n,X=a+u*(r.motor?.741:.58),Y=b+v*(r.motor?.741:.58);
   if(blocked7(a,b,r.motor?.379:.35)||blocked7(X,Y,.32)||r.motor&&blocked7(a-u*.667,b-v*.667,.304)||Math.abs(surface7(a,b)[0]-surface7(cx,cy)[0])>.23||
     hitsCar11(X,Y,.36)||live7&&people7.some(p=>Math.hypot(p.x-X,p.y-Y)<.62)){
     r.blocked=true;r.v=0;break
   }
   cx=a;cy=b
  }
 }else if(f||side){
  let stride=(r.boost?3.15:1.6)*dt/Math.max(1,Math.hypot(f,side));cz=base+1.66;
  move5(f*stride,side*stride)
 }
 const d=Math.hypot(cx-x,cy-y);r.odometer+=d;r.phase+=d*(bike?2.26:4.4);
 if(!bike){
  r.v=d/dt;
  if(d>.0001)rig11.bearing=Math.atan2(cy-y,cx-x);
  rig11.step=mix11(rig11.step,Math.min(1,r.v),13.77,dt);
  if(d<.0001&&rig11.step>.001)redraw();
 }else{
  r.pull13=mix11(r.pull13||0,r.brake||f<0?1:0,21,dt);
  rig11.lean=mix11(rig11.lean,r.steer*clamp(r.v/6,0,1),7.9,dt);
  if(f>.12&&d>.0)rig11.spin+=d*1.188;
 }
 let height=surface7(cx,cy)[0]+(ride10.motor?1.502:bike?1.43:1.66)+(d>0?(bike?.008:.021)*Math.sin(r.phase*2):0);
 if(d||Math.abs(height-cz)>.0005||bike&&(Math.abs(r.steer)>.001||side)){
  cz=height;redraw(true)
 }
 $('speed10').textContent=r.blocked?'前方受阻':(r.v*3.6).toFixed(1)+' km/h';
 $('meters10').textContent=r.odometer<1000?Math.round(r.odometer)+' m':(r.odometer/1000).toFixed(2)+' km'
}

// Authoritative position is always the player contact point in the map's ENU-like
// axes (X north, Y west). A separate camera is lent to the renderer only for its draw.
const rig11={
 third:false,drone:false,last:'walk',distance:3.56,orbit:0,tilt:.128,
 facing:0,bearing:0,leg:0,bob:0,air:0,vertical:0,step:0,stepY:0,
 spin:0,lean:0,idle:0,controller:false,reverse:false,vel:[0,0,0],
 az:0,al:0,frame:null,lookMode:false,freeTurn:0,tiltAim:0,anchor:null,
 suspension:null,showHints:true,turnKey:0,zoom:1,boostFly:0
};
const angle11=a=>Math.atan2(Math.sin(a),Math.cos(a));
const mix11=(a,b,r,dt)=>a+(b-a)*(1-Math.exp(-r*dt));
function motionMode11(){return coach11.aboard?'bus':drive11.active?'car':rig11.drone?'drone':!free7()?'view':ride10.motor?'moped':ride10.bike?'cycle':'walk'}
function motionReset11(){
 coachClear11();
 if(optics11.locked){optics11.locked=false;updateOptics11()}
 if(kick11.state)kickHome11();
 if(hoops11.phase)hoopExit11();
 endTrip11();
 Object.assign(rig11,{suspension:null,drone:false,orbit:0,tilt:.128,air:0,vertical:0,bob:0,lean:0,leg:0,freeTurn:0,spin:0,zoom:1,vel:[0,0,0],anchor:null,step:0,stepY:0});
 Object.assign(drive11,{active:false,visible:false,v:0,dist:0,turn:0,brake:false});
 keys5.clear()
}
function idleRide11(){
 endTrip11();
 rig11.boostFly=0;ride10.v=0;ride10.brake=false;ride10.boost=false;ride10.steer=0;resetJoy10();
 keys5.clear();drive11.brake=false;drive11.v=0;drive11.turn=0;rig11.vel.fill(0)
}
function placeFree11(x,y,a=heading,alt=.015){
 if(rail8())return false;
 const n=safe7(x,y);if(!n)return false;
 const id=active?.key||'tower';
 loc6.here=id;SIX.poses.here=[...n,0,a,alt,17.7];
 open6('here',false);rig11.facing=heading;rig11.bearing=heading;
 return true
}
function mode11(k,asUser=true){
 if(coach11.aboard){if(k==='walk'&&!coach11.request)coachAction11();else toast11('请先按 K 到站下车');return}
 if(!ready)return;
 if(kick11.state)kickHome11();
 if(hoops11.phase)hoopExit11();
 if(asUser){stopFly8();idleRide11()}
 const mode=motionMode11();
 if(mode===k&&walking)return;
 if(k==='drone'){
  if(!walking){SIX.poses.here=[cx,cy,0,heading,.23,19.4];open6('here',false)}
  if(free7()){
    rig11.anchor=[cx,cy,heading];cz+=11.7;elev=.281
  }
  rig11.drone=true;drive11.active=drive11.visible=false;ride10.motor=ride10.bike=false;
  rig11.orbit=0;rig11.vel.fill(0);
  ui5();redraw(true);return
 }
 if(rail8()||!walking){open6(k==='car'?'row10':$('spawn10').value||'row10',false)}
 if(!free7()&&!placeFree11(cx,cy,heading,.03)){open6('row10',false)}
 if(mode==='car'){
  const a=drive11.angle;
  let n=safe7(cx-Math.sin(a)*1.46,cy+Math.cos(a)*1.46);
  if(n)[cx,cy]=n;heading=a
 }
 drive11.active=drive11.visible=false;rig11.drone=false;
 rig11.bob=rig11.air=rig11.orbit=rig11.freeTurn=rig11.lean=0;
 if(k==='car'){
  const lane=startLane11(cx,cy,heading,true,false);
  if(lane){cx=lane.x;cy=lane.y;heading=lane.face}
  if(autoHit11(cx,cy,heading)){
   let found=false;
   for(let i=0;i<48&&!found;i++)for(let j=0;j<12;j++){
    const a=j*PI/6,x=cx+.55*i*Math.cos(a),y=cy+.55*i*Math.sin(a);
    if(!autoHit11(x,y,heading)){cx=x;cy=y;found=true;break}
   }
   if(!found)return msg('附近道路空间不足，可在主街切换驾驶')
  }
  ride10.motor=ride10.bike=false;rig11.third=true;rig11.tilt=.164;rig11.distance=6.04;
  Object.assign(drive11,{x:cx,y:cy,body:0,color:3,angle:heading,active:true,visible:true,v:0,dist:0,turn:0,brake:false});
  cz=surface7(cx,cy)[0]+1.233;elev=.027;
 }else{
  const bike=k==='cycle'||k==='moped';if(!ride10.bike&&bike&&Math.abs(cy-center7(cx))<6.3&&Math.abs(cx+336)<96)heading=.05993;
  start10(bike,k==='moped');
  rig11.distance=ride10.motor?4.887:bike?4.42:3.5;rig11.tilt=bike?.128:.104;
  if(!bike)elev=.016
 }
 rig11.facing=heading;rig11.bearing=heading;rig11.last=k;ui5();redraw(true)
}
function turnCamera11(dx,dy,locked=false){
 const mul=locked?1:-1;
 if(coach11.aboard){
  const s=coach11;s.pan=angle11(s.pan-dx*.0039*mul);s.tilt=clamp(s.tilt+dy*.0034*mul,s.view===2?-.304:-1.126,s.view===2?.88:1.137);
  coachCamera11();redraw(true);return
 }
 if(rig11.drone||!free7()){
  heading-=dx*.0035*mul;elev=clamp(elev+dy*.0035*mul,-1.318,1.502)
 }else if(drive11.active||ride10.bike){
  rig11.orbit=clamp(rig11.orbit-dx*.0043*mul,rig11.third?-PI:-1.473,rig11.third?PI:1.473);
  rig11.freeTurn=1.09;
  if(rig11.third)rig11.tilt=clamp(rig11.tilt+dy*.0033*mul,-.162,1.12);
  else elev=clamp(elev+dy*.0033*mul,-1.21,.93);
 }else{
  heading-=dx*(hoops11.phase?.00104:.0036)*mul;rig11.freeTurn=1.09;
  if(rig11.third)rig11.tilt=clamp(rig11.tilt+dy*.0033*mul,-.15,1.2);
  else elev=clamp(elev+dy*.0033*mul,-1.28,1.31);
 }
 redraw(true)
}
function zoomView11(ratio){
 if(rig11.third&&free7())rig11.distance=clamp(rig11.distance*ratio,drive11.active?3.14:1.23,12.);
 else rig11.zoom=clamp(rig11.zoom/ratio,.72,2.33);
 redraw(true)
}
function changeView11(force){
 if(coach11.aboard)return coachToggle11();
 if(!free7())return;
 rig11.third=force??!rig11.third;
 rig11.distance=drive11.active?6.04:ride10.bike?4.42:3.5;
 rig11.tilt=drive11.active?.16:.103;rig11.orbit=0;
 if(drive11.active)drive11.visible=rig11.third;
 if(!rig11.third)elev=drive11.active?.114:ride10.motor?.211:ride10.bike?.139:.017;
 redraw(true)
}
// Analytic critically damped response for steps and the sprung rider.
// Never feed the camera height back into foot contacts, AI, terrain or routes.
function suspension11(dt){
 const r=rig11;
 if(coach11.aboard||!free7()||dt<=0){r.suspension=null;return}
 const ground=surface7(cx,cy)[0],mode=motionMode11(),s=r.suspension;
 if(!s||mode!==s.mode||Math.abs(s.h-ground)>.72||Math.hypot(cx-s.x,cy-s.y)>2.9){
  r.suspension={mode,x:cx,y:cy,h:ground,v:0};
  return
 }
 const w=drive11.active?24:ride10.bike?21:18;
 const k=Math.exp(-w*dt),d=s.h-ground,j=s.v+w*d;
 Object.assign(s,{x:cx,y:cy,h:ground+clamp(k*(d+j*dt),-.245,.29),v:clamp(k*(s.v-w*j*dt),-2.57,2.57)});
 if(Math.abs(s.h-ground)>.00027)redraw()
}
function beginCamera11(){
 const r=rig11;
 if(coach11.aboard||!free7()){r.frame=null;return null}
 const bike=ride10.bike,auto=drive11.active;
 const original=[cx,cy,cz,heading,elev];
 const foot=surface7(cx,cy)[0], spring=r.suspension;
 const travel=spring&&spring.x===cx&&spring.y===cy?clamp(spring.h-foot,-.245,.29):0;
 const eyeZ=foot+travel;
 const face=auto?drive11.angle:bike?heading:(r.third?r.facing:heading);
 let aim=heading+r.orbit;
 let slope=0;
 if(auto||bike){
  const x=Math.cos(face)*.96,y=Math.sin(face)*.96;
  slope=clamp((surface7(cx+x,cy+y)[0]-surface7(cx-x,cy-y)[0])/1.92,-.16,.16)
 }
 r.frame={x:cx,y:cy,z:foot+r.air,face,aim,slope,auto,bike,foot};
 cz+=travel;
 heading=aim;
 if(r.third){
  let reach=r.distance,limit=reach;
  const height=eyeZ+(auto?1.34:ride10.motor?1.066:bike?1.308:1.328)+r.air*.61;
  const dx=-Math.cos(aim)*Math.cos(r.tilt),dy=-Math.sin(aim)*Math.cos(r.tilt),dz=Math.sin(r.tilt);
  for(let j=.31;j<reach+.2;j+=.17){
   let px=cx+j*dx,py=cy+j*dy;
   if(blocked7(px,py,.154)||surface7(px,py)[0]+.22>=height+dz*j){limit=Math.max(.22,j-.247);break}
  }
  reach=Math.min(reach,limit);
  cx+=dx*reach;cy+=dy*reach;
  if(kick11.state){cx+=.714*Math.sin(aim);cy-=.714*Math.cos(aim)}
  cz=Math.max(height+dz*reach,surface7(cx,cy)[0]+.35);
  elev=r.tilt+(auto?-.027:ride10.motor?.014:bike?Math.atan2(.36,Math.max(1.7,reach)):-.038);
  r.frame.hidden=reach<(auto?2.382:bike?1.196:.575);
  if(auto)drive11.visible=!r.frame.hidden;
  if(r.frame.hidden){cx=original[0];cy=original[1];cz=original[2]+r.air+travel;elev=original[4]}
 }else{
  cz+=r.air;
  if(auto){cx+=.025*Math.cos(face)-.349*Math.sin(face);cy+=.025*Math.sin(face)+.349*Math.cos(face);cz+=.016;drive11.visible=false}
  if(ride10.motor){
   cx-=.108*Math.cos(face)+.063*r.lean*Math.sin(face);
   cy-=.108*Math.sin(face)-.063*r.lean*Math.cos(face);
   cz-=.061
  }else if(bike){
   cx-=.094*Math.cos(face)+.097*r.lean*Math.sin(face);
   cy-=.094*Math.sin(face)-.097*r.lean*Math.cos(face);
   cz+=.059
  }
  elev-=slope*.73
 }
 if(!r.third||r.frame.hidden){
  if(auto)r.frame.foot=eyeZ;
  if(bike)r.frame.z+=travel
 }
 return original
}
function endCamera11(old){
 if(old)[cx,cy,cz,heading,elev]=old;
}
function autoHit11(x,y,a){
 const co=Math.cos(a),si=Math.sin(a);
 for(let d of [-1.57,-.52,.52,1.57]){
  const X=x+d*co,Y=y+d*si;
  if(blocked7(X,Y,.89))return true;
  if(hitsCar11(X,Y,.921))return true;
  if(live7)for(let p of people7)if(Math.hypot(p.x-X,p.y-Y)<1.136)return true
 }
 return false
}
function driveTick11(dt,f,side){
 const d=drive11,r=ride10,v=d.v,wet=climate10.wet;
 const reverse=f<0&&v<.02&&keys5.has('s')&&!r.brake;
 const u=Math.cos(d.angle),w=Math.sin(d.angle);
 const grade=clamp(surface7(cx+u,cy+w)[0]-surface7(cx,cy)[0],-.16,.16);
 const brake=r.brake?8.76:f<0&&v>0?-f*5.48:f>0&&v<0?4.81:0;
 const throttle=reverse?2.04*f:f>0?3.115*f:0;
 const sign=Math.sign(v);
 let speed=v+dt*(throttle-sign*(brake*(1.-.301*wet)+.382+.016*v*v)-(Math.abs(v)>.53?5.91*grade:0));
 if(sign&&v*speed<0)speed=0;
 speed=clamp(speed,-3.01,r.boost?15.41:11.13);
 d.brake=!!brake;d.turn=mix11(d.turn,-.54*side/(1.+.064*Math.abs(speed)),5.97,dt);
 let a=d.angle+Math.tan(d.turn)*speed*dt/2.686*(1.-wet*.112);
 let parts=Math.max(1,Math.ceil(Math.abs(speed*dt)/.189));
 r.blocked=false;
 for(let i=0;i<parts&&speed!==0;i++){
   let X=cx+speed*dt/parts*Math.cos(a),Y=cy+speed*dt/parts*Math.sin(a);
   if(autoHit11(X,Y,a)||Math.abs(surface7(X,Y)[0]-surface7(cx,cy)[0])>.206){
    speed=0;d.brake=true;r.blocked=true;break
   }
   cx=X;cy=Y;heading=d.angle=a;d.dist+=speed*dt/parts;r.odometer+=Math.abs(speed*dt/parts);
 }
 d.v=speed;r.v=Math.abs(speed);d.x=cx;d.y=cy;cz=surface7(cx,cy)[0]+1.233;
 if(side||speed||v||r.brake||Math.abs(d.turn)>.001)redraw(true)
}
function flyTick11(dt){
 const r=rig11;
 const axis=(a,b)=>Number(keys5.has(a))-Number(keys5.has(b));
 const f=clamp(axis('w','s')+ride10.joyY,-1,1),side=clamp(axis('d','a')+ride10.joyX,-1,1);
 const z=axis(' ','control')+axis('r','q')+r.boostFly;
 const rate=(ride10.boost?41:10)*Math.max(.62,Math.min(2.9,(cz-(rail8()?0:ground(cx,cy)))/30));
 let a=Math.cos(heading),b=Math.sin(heading);
 const req=[f*a+side*b,f*b-side*a,z*.73];
 for(let j=0;j<3;j++)r.vel[j]=mix11(r.vel[j],rate*req[j],7.42,dt);
 if(Math.max(...r.vel.map(Math.abs))<.004)return;
 let x=cx+r.vel[0]*dt,y=cy+r.vel[1]*dt;
 cx=rail8()?clamp(x,-131,153):clamp(x,-10187,13190);
 cy=rail8()?clamp(y,-91,92):clamp(y,-3340,14391);
 const floor=rail8()?3:surface7(cx,cy)[0]+3;
 cz=clamp(cz+r.vel[2]*dt,floor,rail8()?108:680);
 ride10.v=Math.hypot(...r.vel);ride10.odometer+=ride10.v*dt;redraw(true)
}
function viewTick11(dt){
 let r=rig11;
 if(!walking)return;
 const axis=(a,b)=>Number(keys5.has(a))-Number(keys5.has(b));
 const yaw=axis('arrowright','arrowleft'),pitch=axis('arrowdown','arrowup');
 if(yaw||pitch)turnCamera11(yaw*dt*(hoops11.phase?143:kick11.state?92:351),pitch*dt*233,true);
 r.freeTurn-=dt;
 if((drive11.active||ride10.bike)&&r.freeTurn<=0&&Math.abs(r.orbit)>.001&&ride10.v>.17){
   r.orbit=mix11(r.orbit,0,4.6,dt);redraw(true)
 }
 if(r.drone)return flyTick11(dt);
 if(!free7())return;
 if(r.air>0||r.vertical!==0){
  r.vertical-=9.81*dt;r.air+=r.vertical*dt;
  if(r.air<=0)r.air=r.vertical=0;redraw(true)
 }
 const diff=angle11(r.bearing-r.facing);
 if(!ride10.bike&&!drive11.active&&Math.abs(diff)>.001){
  r.facing+=diff*(1.-Math.exp(-dt*11));redraw()
 }
 r.idle+=dt;
}
function modeKey11(e){
 if(!walking||!ready||deck11.intro||document.querySelector('dialog[open]')||e.metaKey||e.altKey||e.ctrlKey&&e.key!=='Control'||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 const k=e.key.toLowerCase();
 if(coach11.aboard&&['escape',' ','j'].includes(k)&&!optics11.locked){
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat&&(k!=='escape'||!coach11.request))coachAction11();return
 }
 if((kick11.state||hoops11.phase)&&(k==='escape'||['w','a','s','d','j',' ','m','e'].includes(k))){
  if(hoops11.phase)hoopExit11();else kickHome11();if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();return}
 }
 if(optics11.locked&&!['p','escape','f','l'].includes(k))return;
 if(['arrowup','arrowdown','arrowleft','arrowright'].includes(k)||rig11.drone&&[' ','control','r','q'].includes(k)){
  keys5.add(k);e.preventDefault();e.stopImmediatePropagation();return
 }
 if(e.repeat)return;
 if(k==='j'&&free7()){e.preventDefault();e.stopImmediatePropagation();toggleTrip11();return}
 if(k===' '&&free7()&&!ride10.bike&&!drive11.active){
  if(rig11.air===0)rig11.vertical=3.416;
  e.preventDefault();e.stopImmediatePropagation();return
 }
 if(k==='shift')ride10.boost=true;
 const m={1:'walk',2:'cycle',3:'car',4:'drone',5:'moped',v:drive11.active?'walk':'car',b:ride10.bike?'walk':'cycle',g:rig11.drone?'walk':'drone'}[k];
 if(m){e.preventDefault();e.stopImmediatePropagation();mode11(m);return}
 if(k==='c'){e.preventDefault();changeView11()}
}
window.addEventListener('keydown',modeKey11,true);
window.addEventListener('blur',idleRide11);
document.addEventListener('visibilitychange',()=>{if(document.hidden)idleRide11()});
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement===canvas)turnCamera11(e.movementX,e.movementY,true)
});
canvas.addEventListener('dblclick',e=>{
 if(walking&&e.pointerType!=='touch')canvas.requestPointerLock?.()?.catch(()=>{})
});


main().catch(failure);




(()=>{
const modal=$('immersive'),c=$('sphere'),state=$('loading360');
let g,P,t,yaw=0,pitch=0,fov=64,spot='',current='',drag=null;
const cache={},views={air:[.56,-.53,59],axis:[-.02,.095,56],alley:[-.265,.068,61],back:[2.92,.045,62]};
function boot(){
 g=c.getContext('webgl2',{alpha:false,depth:false,antialias:false});
 if(!g)throw Error();
 P=g.createProgram();
 for(const [stage,source]of [[g.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(uv,0.,1.);}`],[g.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec2 uv;uniform vec4 lens;uniform sampler2D panorama;out vec4 color;
 void main(){
   vec3 d=normalize(vec3(uv.x*lens.x,uv.y*lens.y,1.));
   float z=d.z*cos(lens.w)-d.y*sin(lens.w);
   float y=d.y*cos(lens.w)+d.z*sin(lens.w);
   vec2 p=vec2(.5+(atan(d.x,z)+lens.z)/6.2831853,.5-asin(clamp(y,-1.,1.))/3.14159265);
   color=textureLod(panorama,p,0.);
 }`]]){
  const sh=g.createShader(stage);g.shaderSource(sh,source);g.compileShader(sh);
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(sh));g.attachShader(P,sh)
 }
 g.linkProgram(P);g.useProgram(P);t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);
 for(let [k,v]of [[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
}
function draw360(){
 if(!g||!modal.open||current!==spot)return;
 let s=Math.min(2,devicePixelRatio||1,3840/c.clientWidth),w=Math.round(c.clientWidth*s),h=Math.round(c.clientHeight*s);
 if(!w||!h)return;
 if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}
 let y=Math.tan(fov*Math.PI/360)/Math.max(1,.89*h/w);
 g.uniform4f(g.getUniformLocation(P,'lens'),y*w/h,y,yaw,pitch);g.drawArrays(g.TRIANGLES,0,3);
}
function error360(){state.hidden=false;state.textContent='全景加载失败。可点击右上方“展开图”直接查看。'}
function show(k,img){
 if(k!==spot)return;
 try{
 if(!g)boot();
 if(img.width>g.getParameter(g.MAX_TEXTURE_SIZE)){
   const small=document.createElement('canvas');small.width=4096;small.height=2048;small.getContext('2d').drawImage(img,0,0,4096,2048);img=small;
 }
 g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,img);
 current=k;state.hidden=true;c.style.opacity=1;draw360()
 }catch(e){error360()}
}
window.panoReady=(k,data)=>{
 let im=new Image();im.onload=()=>{cache[k]=im;show(k,im)};im.onerror=error360;im.src=data;
};
function open(k){
 if(!modal.open)modal.showModal();
 spot=k;[yaw,pitch,fov]=views[k];$('flat360').href='../v5/review/360-'+k+'.jpg';
 for(let e of modal.querySelectorAll('[data-spot]'))e.classList.toggle('on',e.dataset.spot===k);
 if(cache[k]){show(k,cache[k]);return}
 state.textContent='加载 6K 全景…';state.hidden=false;c.style.opacity=.2;
 let s=document.createElement('script');s.src='data/v5/pano-'+k+'.js';s.onload=()=>s.remove();s.onerror=error360;document.head.append(s);
}
for(let e of modal.querySelectorAll('[data-spot]'))e.onclick=()=>open(e.dataset.spot);
$('enter360').onclick=()=>open(mode5==='now'?'air':mode5);
$('exit360').onclick=()=>{modal.close();if(spot!==mode5)view5(spot)};
c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
c.onpointermove=e=>{
 if(!drag)return;
 let factor=fov*.01745/c.clientHeight;
 yaw-=(e.clientX-drag[0])*factor;pitch=clamp(pitch+(e.clientY-drag[1])*factor,-1.48,1.48);
 drag=[e.clientX,e.clientY];draw360()
};
c.onpointerup=c.onpointercancel=()=>drag=null;
c.onwheel=e=>{e.preventDefault();fov=clamp(fov+e.deltaY*.038,28,91);draw360()};
new ResizeObserver(draw360).observe(c);
})();

// Local metric routing and cartography. Only matching OSM way vertices share a graph
// node. A bridge crossing a road does not automatically create a turn.
// Restore the clipped 47.98 m part of 103195121. The original OSM centreline
// runs uninterrupted between (-1008.595,-302.718) and (-1243.964,-300.249).
// Reuse identical split endpoints, preserving both the surveyed axes and building rings.
if(MAP9.roads.filter(r=>r[1]===103195121).length===2){
 MAP9.roads.push(['highway',103195121,-1147.908,-301.76,-1099.927,-301.257,[[[-1099.927,-301.76],[-1147.908,-301.257]]]])
}
if(DISTRICT11.rail?.roads)MAP9.roads.push(...DISTRICT11.rail.roads);
const nav11={network:null,target:null,path:[],steps:[],off:[],distance:0,next:null,
 cursor:0,last:[1e6,1e6],lastPaint:0,arrived:false,guide:false,center:null,zoom:1.15,
 hover:null,dirty:true,mini:true,drawTraffic:true,atlas:null};
const meters11=d=>d<995?Math.round(d)+' m':(d*.001).toFixed(d<9900?2:1)+' km';
const targets11=[
 ['row10','鹤岭大厦','主街 · 商铺','street','221006-1',-359.8,-491.32],
 ['bazaar11','鹤岭商业美食街','摊棚 · 路口','stall','220954-8',-369.04,-491.29],
 ['clinic10','湘鹤医院','门诊 · 庭院','hospital','photo_hospital_2',-254,-585],
 ['arcade10','湘锰小学','外廊 · 球场','playground','220951-31',-609,-300],
 ['foot','湘锰中学','圆池 · 教学楼','middle','220926-7',128.93,-1005.3],
 ["railgate11","电化铁路门前","公司门楼 · 影像推定","gateAir11","220959-26",-968.1957,-325.685],
 ["lifting11","北货场门吊","吊钩 · 装卸线","craneAir11","220957-47",-955.9474,-311.132],
 ["eastStore11","老站东街","仓房 · 围墙","railEast11","221006-56",-1209.6923,-507.7041],
 ["viaduct11","高铁桥下步道","专用线 · 双线桥","speedAir11","221006-54",-2073.941,-695.141],
 ["level11","南段道口","乡道 · 轨旁","bridgeSouth11","221006-54",-2246.85,-700],
 ["station11","鹤岭老站","蓝窗站房 · 推定","oldWarehouse11","221002-8",-1301.4083,-533.1497],
 ["steel11","机库侧巷","红砖墙 · 钢窗","depot","221002-13",-1275.5897,-507.4478],
 ["steam11","蒸汽机车","西院 · 退役机车","engineAir11","220957-38",-1294.3916,-464.0048],
 ["fold11","红色折门","检修库 · 八开间","warehouse11","220957-43",-1345.384,-525.2545],
 ["cargo11","敞车编组","平车 · 货场","freight","220957-50",-1244.709,-519.6002],
 ["repair11","老站修理房","坡屋面 · 红棚","yard8","221006-56",-1286.2043,-481.0727],
 ["gate81","红旗村 81 栋","球灯门柱 · 雨巷","red81Sky","rain-30",200.362,-903.534],
 ["hall81","81 栋过道","灯箱 · 双梯窗","red81Sky","rain-28_64",179.536,-904.16],
 ["alley81","红旗村 · 蓝栏小巷","侧巷 · 白瓷砖","red81Sky","rain-48",177.619,-923.18],
 ["bend81","蓝栏转角","老墙 · 树下棚屋","court82Sky","rain-75",148.17,-923.403],
 ["court82","红旗村 · 沿坡宿舍","水表箱 · 落叶","court82Sky","rain-94",135.243,-913.167],
 ["shed82","棚屋旁的斜树","春联 · 小门","court82Sky","rain-106",134.664,-901.719],
 ["basket11","广场篮球场","五球投篮 · K","plazaTrack11","221006-14_26",-77.285,-570.634],
 ["blue11","红旗社区蓝顶楼","玻璃底商 · 楼间停车场","plazaBack11","221006-6_4",-49.013,-553.737],
 ["fieldstall11","广场水果摊","折叠篷 · 水果筐","plazaTrack11","221006-47_16",-119.87,-568.81],
 ["awning11","集市长廊","棚架 · 摊位","plazaTrack11","221006-14_26",-90.814,-595.69],
 ["belt11","合力高架输送廊","十六孔 · 双塔","beltSky11","iron-312",-600.1002658546704,370.3885631077291],
 ["yellow11","老厂桥头","黄黑桥栏 · 门房","beltSky11","iron-266_65",-563.517814,391.97292],
 ["hopper11","料斗外梯","锥斗 · 窄钢梯","beltSky11","iron-318",-617.5151202391579,346.11220522480943],
 ["truss11","敞口长料棚","钢桁架 · 侧窗","trussAir11","iron-354",-661.8802490047381,254.51180328455595],
 ["officeH11","合力矿冶集团办公楼","石狮与红雨棚 · 落位推定","officeAirH11","iron-159_94",-561.896,389.593],
 ["porchH11","合力 · 旧门厅","水磨石地面与玻璃门廊","officeAirH11","iron-162_21",-546.21,391.92],
 ['standTop11','田径场主席台','蓝檐 · 红阶','stand8','220926-10',150.0591,-1059.4253],
 ['stadium11','田径场','看台 · 绿茵','stand','221006-19',123,-1078],
 ['flats10','红旗片区','家属院 · 阳台','hongqi','220957-30',162.5,-421],
 ['commune10','果沙塘片区','院巷 · 民居','guosha','220957-24',-199,-297],
 ['lane10','跃进片区','巷口 · 家属楼','yuejin','220957-30',-581,-594],
 ['white10','白冲片区','街坊 · 住宅','baichong','220957-30',-127,-721],
 ['coachOut11','鹤岭大厦站 · 往运输部','2 路 · 站位推定','hotel11',null,-320.172,-481.411],
 ['coachIn11','鹤岭大厦站 · 往锰矿','2 路 · 站位推定','hotel11',null,-319.772,-490.734],
 ['coachBack11','运输部公交站','2 路返程 · K 上车','bankSky11',null,-819.643,-457.069],
 ['bus11','锰矿（鹤岭镇）站','2 路往运输部 · K 上车','bankSky11','220959-23',-124.45,-492.19],
 ['gStone11','鹤岭广场','广场碑 · 踏板车','bankSky11','220959-18',-89.386,-494.15],
 ['porch11','文化宫台阶','六级踏步 · 位置推定','front','photo_square_0',-97,-543.4],
 ['palace11','湘锰文化宫','老照片复原 · 位置推定','front',null,-97,-493.6],
 ['south10','万顺沿街','商铺 · 门头','south10','220954-55',-408,-480],
 ["stoneWing11","扇形广场树阵","树池 · 双帧拟合","wing11","221006-41",690.534,-837.048],
 ["grille11","红架下站","底梁 · 黄网","terrace11","220959-46",754.393,-849.378],
 ["shade11","南广场休息廊","新貌 · 推演","wing11","220959-48",745.198,-898.542],
 ["park11","矿山公园南广场","石坪 · 主轴推定","fan11","221006-44",735.7696,-902.2368],
 ["derrick11","矿山红架","山脊平台 · 推演","headframe11","221006-38",749.217,-804.093],
 ["pergola11","公园长廊","白柱 · 瓦亭推演","terrace11",null,857.5528,-912.3295],
 ["hall11","大厦门廊","临街入口 · 石象","tower","221006-2",-336.72,-497],
 ["corner11","惠民大药房","转角 · 百姓鞋园","tower","221006-2",-321,-493],
 ["clinic11","医院路口","蓝色导向牌","hospital","220959-5",-285,-490.2],
 ["entry11","医院门前","玻璃门 · 檐廊","hospital","photo_hospital_2",-254,-594],
 ["rose11","湘锰小学外廊","粉色栏板 · 台地","school","220951-31",-601,-302],
 ["steps11","蓝门台阶","白瓷砖 · 外阶","school","220951-39",-565,-348.02],
 ["brickYard11","砖楼小院","红砖和格窗","school","220951-46",-567,-351],
 ["textile11","万顺门面","沿街店屋 · 货架","tower","220954-55",-410,-494.1],
 ["homeAlley11","医院北巷","住宅与入户院道","hospital","220957-20",-308,-583],
 ["northCourt11","红旗院口","车棚与楼道","hongqi","221006-11",157.1,-406],
 ["booth11","前街集市","果蔬 · 摊位","tower","220954-8",-374,-491.84],
 ["oldBank11","湘潭农商行街口","沿街裙楼 · 位置推定","bankSky11","221006-8",-134.481,-424.11],
 ["courtyard11","老十字街红砖楼","内院 · 双圆罐","bankSky11","221006-8",-87.4,-419],
 ["eastShop11","十字街东铺","门市 · 雨棚","bankSky11","221006-10",-113.67,-481.13],
 ["twins11","果沙街口","塔楼 · 长廊","westCourt11","220957-64",-127.5,-431.142],
 ["blueLane11","蓝棚后巷","红砖窗 · 压型板","bankSky11","221006-10",-67.522,-462.6],
 ["worksView11","春兰路白楼","街角 · 影像推演","plantPan11","220957-61",912.13,-1043.64],
 ["officeView11","园区办公楼","CMAB 单列 · 估高","westOffice11","221006-44",992.78,-907.74],
 ["millApron11","春兰路厂房","蓝顶 · 生产区推定","millSky11","220957-61",644,-999],
 ["plantLane11","厂前路","门岗 · 厂前广场","millSky11","220957-59",918.3,-1026],
 ['brick10','红窗老楼','立面类型参照','brick10','220957-11',-305,-600]
].map(([id,title,type,shot,source,x,y])=>({id,title,type,shot,source,x,y}));
for(const [k,label,site,x,y,a,b]of [
 ["hall11","大厦门廊","tower",-336.72,-497,-1.46,-0.215],
 ["corner11","惠民大药房","tower",-321,-493,-0.28,-0.189],
 ["stroll15","药房街角 · 街景","tower",-314.16,-491.539,-2.67,.154],
 ["rest15","院落 · 长椅","tower",-314.033,-589.02,-.525,.218],
 ["verge15","大厦外 · 休息点","tower",-325.29,-493.62,2.25,.238],
 ["clinic11","医院路口","hospital",-285,-490.2,-2.877,-0.12],
 ["entry11","医院门前","hospital",-254,-594,-1.56,-0.046],
 ["rose11","湘锰小学外廊","school",-601,-302,0.526,-0.311],
 ["steps11","蓝门台阶","school",-565,-348.02,3.137,-0.212],
 ["brickYard11","砖楼小院","school",-567,-351,0.071,-0.139],
 ["textile11","万顺门面","tower",-410,-494.1,-2.303,-0.099],
 ["homeAlley11","医院北巷","hospital",-308,-583,-1.82,-0.041],
 ["northCourt11","红旗院口","hongqi",157.1,-406,-1.75,-0.022],
 ["booth11","前街集市","tower",-374,-491.84,3.395,0.034],
 ['bazaar11','鹤岭商业美食街','tower',-369.04,-491.29,-.282,-.094],
 ["railgate11","电化铁路门前","mine",-968.1957,-325.685,1.01,-0.08],
 ["lifting11","北货场门吊","mine",-955.9474,-311.132,1.066,-0.272],
 ["eastStore11","老站东街","mine",-1209.6923,-507.7041,-2.3801,0.076],
 ["viaduct11","高铁桥下步道","mine",-2073.941,-695.141,-3.069,-0.178],
 ["level11","南段道口","mine",-2246.85,-700,-0.361,-0.118],
 ["station11","鹤岭老站","mine",-1301.4083,-533.1497,0.7609,-0.072],
 ["steel11","机库侧巷","mine",-1275.5897,-507.4478,3.4399,-0.169],
 ["steam11","蒸汽机车","mine",-1294.3916,-464.0048,-2.2911,0.018],
 ["fold11","红色折门","mine",-1345.384,-525.2545,0.2309,-0.199],
 ["cargo11","敞车编组","mine",-1244.709,-519.6002,3.4119,-0.082],
 ["repair11","老站修理房","mine",-1286.2043,-481.0727,3.5199,-0.048],
 ["gate81","红旗村 81 栋","hongqi",200.362,-903.534,3.028,-0.146],
 ["hall81","81 栋过道","hongqi",179.536,-904.16,3.112,-0.082],
 ["alley81","红旗村 · 蓝栏小巷","hongqi",177.619,-923.18,3.116,-0.019],
 ["bend81","蓝栏转角","hongqi",148.17,-923.403,2.548,-0.079],
 ["court82","红旗村 · 沿坡宿舍","hongqi",135.243,-913.167,1.86,-.01],
 ["shed82","棚屋旁的斜树","hongqi",134.664,-901.719,1.61,-.026],
 ["basket11","广场篮球场","square",-77.285,-570.634,0.137,-0.187],
 ["blue11","红旗社区蓝顶楼","square",-49.013,-553.737,0.865,-0.244],
 ["fieldstall11","广场水果摊","square",-119.87,-568.81,-2.244,0.01],
 ["awning11","集市长廊","square",-90.814,-595.69,-1.653,0.017],
 ["belt11","合力高架输送廊","mine",-600.1002658546704,370.3885631077291,-1.993,-0.304],
 ["yellow11","老厂桥头","mine",-563.517814,391.97292,-2.664138,-0.067],
 ["hopper11","料斗外梯","mine",-617.5151202391579,346.11220522480943,-2.783,-0.498],
 ["truss11","敞口长料棚","mine",-661.8802490047381,254.51180328455595,-2.016,-0.162],
 ["officeH11","合力矿冶集团办公楼","mine",-561.896,389.593,-0.065,-0.299],
 ["porchH11","合力 · 旧门厅","mine",-546.21,391.92,-0.646,0.102],
 ['standTop11','蓝顶主席台','middle',150.0591,-1059.4253,-1.494,.167],
 ['stadium11','田径场','middle',123,-1078,.608,-.113],
 ["stoneWing11","扇形广场树阵","park",690.534,-837.048,-0.912,0.1],
 ["grille11","红架下站","park",754.393,-849.378,2.005,-0.218],
 ["shade11","南广场休息廊","park",745.198,-898.542,0.812,-0.033],
 ["park11","矿山公园南广场","park",735.7696,-902.2368,1.385,-0.112],
 ["derrick11","矿山红架","park",749.217,-804.093,-1.286,0.304],
 ["pergola11","公园长廊","park",857.5528,-912.3295,1.43,-0.04],
 ["oldBank11","湘潭农商行街口","guosha",-134.481,-424.11,3.1416,-0.157],
 ["courtyard11","老十字街红砖楼","guosha",-87.4,-419,-1.96,-0.201],
 ["eastShop11","十字街东铺","guosha",-113.67,-481.13,0.319,-0.112],
 ["twins11","果沙街口","guosha",-127.5,-431.142,0.852,-0.362],
 ["blueLane11","蓝棚后巷","guosha",-67.522,-462.6,1.768,-0.129],
 ["worksView11","春兰路白楼","park",912.13,-1043.64,-.611,-.233],
 ["officeView11","园区办公楼","park",992.78,-907.74,0.745,-0.31],
 ["millApron11","春兰路厂房","park",644,-999,-1.596,-0.072],
 ["plantLane11","厂前路","park",918.3,-1026,-3.188,-.05],
 ['coachOut11','鹤岭大厦站 · 往运输部','tower',-320.172,-481.411,-3.034,.099],
 ['coachIn11','鹤岭大厦站 · 往锰矿','tower',-319.772,-490.734,-.147,.118],
 ['coachBack11','运输部公交站','yuejin',-819.643,-457.069,-.84,.086],
 ['bus11','锰矿（鹤岭镇）站','square',-124.45,-492.19,1.564,.115],
 ['gStone11','鹤岭广场','square',-89.386,-494.15,-1.685,.239],
 ['porch11','文化宫台阶 · 推定','court',-97,-543.4,1.56,.062],
 ['palace11','湘锰文化宫前','court',-97,-493.6,-1.573,-.156]
]){
 spots10[k]=[label,site,x,y,a,b];loc6[k]=site;SIX.poses[k]=[x,y,0,a,b,17.53];
 $('spawn10').add(new Option(label,k))
}
function stationLocal11(u,v){
 const [x,y,z,a]=DISTRICT11.rail?.pose||[-1307.4,-513.2,-1.714,.4329],c=Math.cos(a),s=Math.sin(a);
 return [x+u*c-v*s,y+u*s+v*c]
}
function network11(){
 if(nav11.network&&nav11.network.fused===fused)return nav11.network;
 const nodes=[],where=new Map(),routes=[];
 function make(x,y,join=true){
  const k=x+':'+y;
  if(join&&where.has(k))return where.get(k);
  let i=nodes.length;
  nodes.push([x,y,[]]);if(join)where.set(k,i);return i
 }
 for(const [kind,id,x0,y0,x1,y1,rings]of MAP9.roads){
  if(kind!=='highway')continue;
  for(const ring of rings){
   if(!ring.length)continue;
   let prev=make(...ring[0]);
   for(let j=1;j<ring.length;j++){
    let [x,y]=ring[j-1],[x2,y2]=ring[j],d=Math.hypot(x2-x,y2-y);
    const count=Math.max(1,Math.ceil(d/8.7));
    for(let k=1;k<=count;k++){
     let i=k===count?make(x2,y2):make(x+(x2-x)*k/count,y+(y2-y)*k/count,false);
     if(i!==prev){nodes[prev][2].push([i,d/count,id]);nodes[i][2].push([prev,d/count,id]);routes.push([prev,i,id])}
     prev=i
    }
   }
  }
 }
 // Park walks use local model geometry. Connect once to way 660707567 at its nearest sample.
 const parkHub=[726.4739,-996.8655];
 let entry=0,d0=Infinity;
 for(let i=0;i<nodes.length;i++){
  const [x,y]=nodes[i],d=Math.hypot(x-parkHub[0],y-parkHub[1]);
  if(d<d0&&nodes[i][2].some(q=>q[2]===660707567)){entry=i;d0=d}
 }
 let plantEntry=0,plantMin=Infinity;
 for(let i=0;i<nodes.length;i++){
  const [x,y,eg]=nodes[i],d=Math.hypot(x-995,y+1028);
  if(eg.some(q=>q[2]===660707567)&&d<plantMin){plantEntry=i;plantMin=d}
 }
 const links=[[[727.8693,-986.9633],[729.2648,-977.0612],[732.1952,-956.2666],[738.056,-914.6776],[735.7696,-902.2368],[741.6439,-867.7188],[742.1752,-849.6158],[729.8606,-843.8409],[731.6746,-830.9681],[732.7776,-815.9753],[732.4717,-803.8136],[734.7043,-787.9702],[734.957,-771.848],[741.303,-762.643],[750.019,-758.125],[757.867,-759.766],[759.546,-762.184],[759.244,-764.326],[754.667,-796.805],[754.546,-797.663],[750.176,-797.286],[749.217,-804.093]],[[735.7696,-902.2368],[745.5054,-890.4803],[778.8803,-890.1342],[807.0384,-898.1418],[836.4523,-897.2375],[852.4488,-905.551],[857.5528,-912.3295],[869.414,-828.1612]]];
 links.push(...[[[735.7696,-902.2368],[735.338,-887.815],[727.924,-882.953],[707.558,-865.945],[699.425,-857.73],[693.055,-847.036],[690.534,-837.048]],[[741.6439,-867.7188],[744.268,-856.152],[749.689,-851.119],[754.393,-849.378]],[[735.7696,-902.2368],[745.198,-898.542]]]);
  links.push([nodes[plantEntry].slice(0,2),[995,-1013],[995.4,-981.4],[996,-938],[996,-919],[992.78,-907.74]]);
  for(let [n,list] of links.entries()){
  let prev=n?make(...list.shift()):entry;
  for(let [x,y]of list){
   let i=make(x,y),a=nodes[prev],len=Math.hypot(x-a[0],y-a[1]);
   a[2].push([i,len,'park11']);nodes[i][2].push([prev,len,'park11']);prev=i
  }
 }
 // Access from the northern road to the square, with the alternative palace axis
 // following the modelled open space between flowerbeds in the archive layer.
 const arrivals=fused?[[-97,-490.55],[-97,-493.6],[-97,-505.4],[-97,-518.32],[-97,-530.7],[-97,-539.9],[-97,-543.4]]:
  [[-92.045,-490.5],[-89.386,-494.15],[-91.909,-497.14],[-92.274,-501.921],[-91.8,-506.54],[-88.715,-516.17],[-88.715,-536.38],[-88.715,-551.5],[-88.715,-564.14]];
 let gate=-1,best=7.5;
 for(let [j,p]of nodes.entries()){
  const d=Math.hypot(p[0]-(fused?-100.1:-91.99),p[1]+484.61);
  if(d<best){gate=j;best=d}
 }
 if(gate>=0)for(const pos of arrivals){
   const i=make(...pos),p=nodes[gate],length=Math.hypot(pos[0]-p[0],pos[1]-p[1]);
   p[2].push([i,length,'court']);nodes[i][2].push([gate,length,'court']);gate=i;
 }
 // Former station. This access follows the gap between HL-B2DBCF015 and
 // HL-F82AA0F60 into a modelled service path. The crossing isn't a public OSM way.
 const railGate=stationLocal11(72.56,151.25);
 let portal=-1,nearest=9;
 for(let i=0;i<nodes.length;i++){
  const [x,y,edges]=nodes[i],d=Math.hypot(x-railGate[0],y-railGate[1]);
  if(d<nearest&&edges.some(e=>e[2]===103258116)){portal=i;nearest=d}
 }
 if(portal>=0)for(const [k,line]of [
  [[72.56,151.25],[73,144],[73.6,138],[74.21,130],[74.67,120],[74.22,109],[74,100],[74,83],[74,68],[74,43],[72,33],[74.4,16],[70,10.5],[66,10.1],[65,4],[65,-6.3],[72.86,-7],[72.86,-20.4],[72.86,-32.2],[72.86,-41.5]],
  [[65,-6.3],[51,-7.577],[31.289,-8.123],[30.9,-7.45],[28,-7.43],[1,-7.82],[-26,-7.6],[-39.537,4.992]],
  [[72,33],[60,33],[48,34.9],[32.446,39.2]],
  [[65,4],[59.75,15],[48,18],[32.718,20.272]],
  [[72.86,-20.4],[54,-20.46],[29,-20.61],[-2.93,-20.623]],
  [[72.86,-41.5],[85,-41.5],[91,-36]],
  [[72.86,-32.2],[54.223,-32.109]]
 ].entries()){
  let prev=k?make(...stationLocal11(...line[0])):portal;
  for(let pos of line.slice(1)){
   const [x,y]=stationLocal11(...pos),i=make(x,y),a=nodes[prev],d=Math.hypot(x-a[0],y-a[1]);
   a[2].push([i,d,'yard']);nodes[i][2].push([prev,d,'yard']);prev=i
  }
 }
 // Residential links follow openings in the edited footprints, separate from OSM roads.
 for(const line of [
  [[199.321,-904.873],[193,-904.16],[186.3,-904.16],[179.536,-904.16],[172,-904.16],[166.27,-904.16],[160.22,-904.16],[152.8,-904.16],[146.231,-904.16],[139.32,-904.16],[134.771,-904.16]],
  [[199.321,-904.873],[200.729,-912.328],[202.142,-919.791],[199.861,-922.585],[194.79,-922.711],[189.017,-923.101],[183.97,-923.391],[177.619,-923.18],[170.982,-923.362],[164.587,-923.374],[158.152,-923.287],[152.783,-923.321],[148.17,-923.403],[142.681,-923.416],[137.637,-923.232],[135.401,-922.486],[135.287,-918.319],[135.243,-913.167],[134.771,-904.16],[134.664,-901.719],[134.277,-896.805],[134.416,-890.463],[134.529,-885.803],[133.068,-879.047],[132.948,-872.841],[132.264,-867.665],[132.052,-861.161],[131.922,-855.37],[131.574,-849.274],[131.638,-843.413],[131.842,-837.821]],
  DISTRICT11.rail?.trail,[[-988.559,-309.556],[-982.679,-315.092],[-975.12,-321.087],[-968.1957,-325.685],[-964.619,-321.896],[-961.281,-317.672],[-955.9474,-311.132]]]){
  if(!line?.length)continue;
  let prev=make(...line[0]);
  for(const pos of line.slice(1)){
   const i=make(...pos),a=nodes[prev],len=Math.hypot(pos[0]-a[0],pos[1]-a[1]);
   a[2].push([i,len,'yard']);nodes[i][2].push([prev,len,'yard']);prev=i
  }
 }
 let label=0;const sets=new Int32Array(nodes.length);
 for(let i=0;i<nodes.length;i++){
  if(sets[i])continue;
  label++;let open=[i];sets[i]=label;
  while(open.length){let j=open.pop();for(let [k]of nodes[j][2])if(sets[k]===0){sets[k]=label;open.push(k)}}
 }
 return nav11.network={nodes,sets,routes,fused}
}
function nearestNode11(x,y,group=0){
 const {nodes,sets}=network11();let min=Infinity,k=-1;
 for(let i=0;i<nodes.length;i++){
   if(group&&sets[i]!==group)continue;
   let p=nodes[i],d=(p[0]-x)**2+(p[1]-y)**2;
   if(d<min){k=i;min=d}
 }
 return [k,Math.sqrt(min)]
}
class Heap11{
 constructor(){this.q=[]}
 add(key,weight){
  let i=this.q.length;
  while(i>0){let j=(i-1)>>1;if(this.q[j][1]<=weight)break;this.q[i]=this.q[j];i=j}
  this.q[i]=[key,weight]
 }
 pull(){
  let h=this.q,out=h[0][0],e=h.pop(),n=h.length;
  if(n){
   let j=0;
   while((2*j+1)<n){let k=2*j+1;if(k+1<n&&h[k+1][1]<h[k][1])k++;if(h[k][1]>=e[1])break;h[j]=h[k];j=k}
   h[j]=e
  }
  return out
 }
}
function roadSearch11(start,end){
 let {nodes}=network11(),cost=new Float64Array(nodes.length),prev=new Int32Array(nodes.length),closed=new Uint8Array(nodes.length);
 cost.fill(Infinity);cost[start]=0;const heap=new Heap11();heap.add(start,0);
 const [a,b]=nodes[end];
 while(heap.q.length){
  const j=heap.pull();if(closed[j])continue;closed[j]=1;
  if(j===end){
   let route=[nodes[j].slice(0,2)],k=j;
   while(k!==start){k=prev[k];route.push(nodes[k].slice(0,2))}
   return route.reverse()
  }
  for(const [k,d]of nodes[j][2]){
   const n=cost[j]+d;
   if(n>=cost[k]||closed[k])continue;
   cost[k]=n;prev[k]=j;heap.add(k,n+Math.hypot(a-nodes[k][0],b-nodes[k][1]))
  }
 }
 return []
}
function clearSpan11(a,b,stepLimit=.425,spacing=.205){
 const dx=b[0]-a[0],dy=b[1]-a[1],m=Math.max(1,Math.ceil(Math.hypot(dx,dy)/spacing));
 let h=surface7(...a)[0];
 for(let j=1;j<=m;j++){
  let x=a[0]+j*dx/m,y=a[1]+j*dy/m;
  if(blocked7(x,y,.331))return false;
  const z=surface7(x,y)[0];if(Math.abs(z-h)>stepLimit)return false;h=z;
 }
 return true
}
// Small local A* for the last courtyard approach. Failed approaches remain dotted.
// Endpoints are in metres, and the grid never joins across a wall diagonally.
function yardPath11(a,b,limit=3000){
 if(clearSpan11(a,b))return [a,b];
 if(Math.hypot(a[0]-b[0],a[1]-b[1])>142)return [];
 const size=1.12,neighbors=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
 let start=0,best=new Map([[0,0]]),parent=new Map(),closed=new Set(),at=new Map([[0,a]]),q=new Heap11();
 q.add(start,0);
 while(q.q.length&&closed.size<limit){
  let cur=q.pull();if(closed.has(cur))continue;closed.add(cur);
  let p=at.get(cur),left=Math.hypot(b[0]-p[0],b[1]-p[1]);
  if(left<2.36&&clearSpan11(p,b)){
   let res=[b,p];while(cur!==0){cur=parent.get(cur);res.push(at.get(cur))}
   res.reverse();let knots=[a],j=0;
   while(j<res.length-1){
    let k=Math.min(res.length-1,j+13);
    while(k>j+1&&!clearSpan11(res[j],res[k]))k--;
    knots.push(res[k]);j=k
   }
   return knots
  }
  for(let [i,j]of neighbors){
   const index=cur+i*4096+j,cost=best.get(cur)+size*(i&&j?1.414214:1);
   if(closed.has(index)||cost>=(best.get(index)??Infinity))continue;
   let e=[p[0]+i*size,p[1]+j*size];
   if(!clearSpan11(p,e))continue;
   best.set(index,cost);parent.set(index,cur);at.set(index,e);
   q.add(index,cost+1.023*Math.hypot(e[0]-b[0],e[1]-b[1]))
  }
 }
 return []
}
function routeFrom11(x,y,t){
 const a=[x,y],b=[t.x,t.y],sep=Math.hypot(t.x-x,t.y-y);
 if(sep<=58){
   const path=yardPath11(a,b);if(path.length)return {path,gaps:[]}
 }
 let [st,sd]=nearestNode11(x,y),[en,ed]=nearestNode11(t.x,t.y,network11().sets[st]);
 if(sd>171||ed>171)return {path:[a,b],gaps:[0]};
 let core=roadSearch11(st,en);if(!core.length)return {path:[a,b],gaps:[0]};
 // A public centreline can intersect a mapped building or the edge of a terrace.
 // Find a local detour around a complete run of bad edges, including the final approach.
 const points=[a,...core,b],path=[a],gaps=[],last=points.length-1;
 let probes=0;
 for(let i=0;i<last;){
  if(clearSpan11(points[i],points[i+1])){if(Math.hypot(...minus11xy(points[i],points[i+1]))>.001)path.push(points[i+1]);i++;continue}
  let j=i+1;while(j<last&&(blocked7(...points[j],.32)||!clearSpan11(points[j],points[j+1])))j++;
  let link=++probes<=14?yardPath11(points[i],points[j],3600):[];
  if(link.length)path.push(...link.slice(1));
  else{gaps.push(path.length-1);path.push(points[j])}
  i=j
 }
 if(path.length===1)path.push(b);
 return {path,gaps}
}
function selectRoute11(t){
 const r=nav11;
 r.target=t;r.arrived=false;r.dirty=true;r.cursor=0;r.path=[];r.distance=0;r.gaps=[];
 if(!t||rail8())return;
 dateFor11(t.id,true);
 const xy=safe7(t.x,t.y);
 if(xy)t=r.target={...t,x:xy[0],y:xy[1]};
 const out=routeFrom11(cx,cy,t);
 r.path=!out.gaps.length&&motionMode11()==='walk'?sidewalkPath11(out.path):out.path;r.gaps=out.gaps;r.last=[cx,cy];r.steps=Array(r.path.length).fill(0);
 for(let j=r.path.length-2;j>=0;j--)r.steps[j]=r.steps[j+1]+Math.hypot(...minus11xy(r.path[j],r.path[j+1]));
 r.distance=r.steps[0]||0;r.next=r.path[1]||[t.x,t.y]
}
function minus11xy(a,b){return [a[0]-b[0],a[1]-b[1]]}
function routeTick11(){
 const s=nav11;
 if(!s.target||!s.path.length||s.arrived||rail8())return;
 let distance=Math.hypot(cx-s.target.x,cy-s.target.y);
 if(distance<3.35){s.arrived=true;s.distance=0;s.dirty=true;return}
 let best=1e10;
 for(let i=Math.max(0,s.cursor-2);i<Math.min(s.path.length-1,s.cursor+23);i++){
  const [x,y]=s.path[i],next=s.path[i+1],[dx,dy]=minus11xy(next,[x,y]);
  const t=clamp(((cx-x)*dx+(cy-y)*dy)/(dx*dx+dy*dy||1),0,1);
  const d=Math.hypot(x+dx*t-cx,y+dy*t-cy);
  if(d>best+.01)continue;
  best=d;s.cursor=i;s.distance=s.steps[i+1]+Math.hypot(dx,dy)*(1-t)+d;
  s.next=s.path[t>.714?Math.min(i+2,s.path.length-1):i+1]
 }
 if(best>14&&Math.hypot(cx-s.last[0],cy-s.last[1])>21&&!rig11.drone)selectRoute11(s.target)
}

// Pedestrian routing near active vehicle paths. Build once from the actual resampled
// traffic lanes, in map metres. Do not change road centre lines or surveyed footprints.
let walkingField11=null,bakedWalk11=null;
function walkGrid11(){
 if(walkingField11)return walkingField11;
 const xmin=-703,ymin=-601,dx=.72,col=854,row=241,n=col*row;
 const key=(x,y)=>Math.round((x-xmin)/dx)+col*Math.round((y-ymin)/dx);
 const pos=i=>[xmin+(i%col)*dx,ymin+Math.floor(i/col)*dx];
 const inside=(x,y)=>x>xmin+2&&y>ymin+2&&x<xmin+(col-4)*dx&&y<ymin+(row-4)*dx;
 const lanes=new Float32Array(n).fill(28),price=new Float32Array(n).fill(1);
 for(let road of roadLanes11)for(let [x,y]of road.samples){
  const j=key(x,y);
  for(let k=-7;k<=7;k++)for(let h=-7;h<=7;h++){
   let i=j+k*col+h,[u,v]=pos(i),d=(u-x)**2+(v-y)**2;
   if(lanes[i]>d)lanes[i]=d
  }
 }
 for(let i=0;i<n;i++)if(lanes[i]<28){
  const [x,y]=pos(i),d=Math.sqrt(lanes[i]);
  // A continuous pedestrian crossing at the animated traffic lights.
  const zebra=Math.abs(x-cross7)<.74&&Math.abs(y-center7(x))<5.615;
  price[i]=zebra?1.112:d<1.68?11:d<2.232?5:d<2.76?1.91:d<3.28?1.175:1;
 }
 const cache=new Int8Array(n*8);
 return walkingField11={n,col,row,key,pos,inside,lanes,price,cache}
}
// Keep the corners retained by the routing grid when a chord would cut
// across a raised apron or drop from a loading platform onto the road.
function walkSpan11(a,b){return clearSpan11(a,b,.248,.097)}
function sidewalkPath11(path,mask=bakedWalk11){
 if(!roadLanes11.length||path.length<2||!path.some(([x,y])=>x>-690&&x< -91&&y>-595&&y< -446))return path;
 const {n,col,key,pos,inside,lanes,price,cache}=walkGrid11();
 const near=p=>inside(...p)&&lanes[key(...p)]<24;
 let first=path.findIndex(near),last=path.findLastIndex(near);
 if(first<0)return path;
 if(first&&inside(...path[first-1]))first--;
 if(last+1<path.length&&inside(...path[last+1]))last++;
 if(first===last)return path;
 const a=path[first],b=path[last],d=Math.hypot(...minus11xy(a,b));
 if(d<3.4)return path;
 // Retain the original walk's corridor. The local solver must not turn a main-street
 // route into a shortcut through private yards or across the middle of a block.
 const band=new Uint8Array(n).fill(25);
 for(let k=first;k<last;k++){
  const [x,y]=path[k],dx=path[k+1][0]-x,dy=path[k+1][1]-y;
  const count=Math.max(1,Math.ceil(Math.hypot(dx,dy)/1.934));
  for(let j=0;j<=count;j++){
   let idx=key(x+dx*j/count,y+dy*j/count);
   for(let l=-20;l<=20;l++)for(let h=-20;h<=20;h++){
    const u=idx+h+l*col,r=Math.min(25,Math.round(Math.sqrt(h*h+l*l)));
    if(r<band[u])band[u]=r
   }
  }
 }
 const q=new Heap11(),closed=new Uint8Array(n),best=new Float32Array(n).fill(Infinity),parent=new Int32Array(n);
 let offsets=[1,-1,col,-col,1+col,-1-col,col-1,1-col];
 function cost(u,v,l){
  let j=(u[0]+v[0])*.5,k=(u[1]+v[1])*.5;
  return l*((price[key(...u)]+2*price[key(j,k)]+price[key(...v)])*.25+Math.max(0,band[key(j,k)]-9)*.128)
 }
 function add(i,prev,cost){
  if(closed[i]||cost>=best[i])return;
  best[i]=cost;parent[i]=prev;
  let [x,y]=pos(i);
  q.add(i,cost+1.107*Math.hypot(x-b[0],y-b[1]))
 }
 const origin=key(...a);
 for(let i of [origin,...offsets.map(k=>origin+k)]){
  let p=pos(i);
  if(walkSpan11(a,p))add(i,-1,cost(a,p,Math.hypot(...minus11xy(a,p))))
 }
 let visits=0;
 while(q.q.length&&visits<(mask?47000:11340)){
  const i=q.pull();if(closed[i])continue;
  closed[i]=1;visits++;
  const p=pos(i),left=Math.hypot(...minus11xy(p,b));
  if(left<1.336&&walkSpan11(p,b)){
   let r=[b];for(let j=i;j>=0;j=parent[j])r.push(pos(j));
   r.push(a);r.reverse();
   const knots=[a];
   for(let j=0;j<r.length-1;){
    let k=j+1,z=Math.min(j+20,r.length-1),margins=[1.19];
    for(let f=j+1;f<=z;f++){
     const t=price[key(...r[f])];
     if(t>=4){z=f-1;break}
     margins.push(Math.max(t,margins.at(-1)))
    }
    // Check long lines first so a clear, straight pavement is traced only once.
    for(let f=z;f>j+1;f--){
     const p=r[f],maxPrice=margins[f-j];
     const dx=p[0]-r[j][0],dy=p[1]-r[j][1],m=Math.ceil(Math.hypot(dx,dy)/.36);
     let clear=true;
     for(let h=1;h<m;h++)if(price[key(r[j][0]+dx*h/m,r[j][1]+dy*h/m)]>Math.max(1.19,maxPrice)){clear=false;break}
     if(clear&&walkSpan11(r[j],p)){k=f;break}
    }
    if(Math.hypot(...minus11xy(knots.at(-1),r[k]))>.008)knots.push(r[k]);
    j=k
   }
   if(mask&&knots.some((p,i)=>i&&!walkSpan11(knots[i-1],p)))return sidewalkPath11(path,null);
   return [...path.slice(0,first),...knots,...path.slice(last+1)]
  }
  for(let u=0;u<8;u++){
   const j=i+offsets[u];if(closed[j])continue;
   if(mask&&!(mask[i]&(1<<u)))continue;
   let r=pos(j);if(!inside(...r))continue;
   const c=best[i]+cost(p,r,u<4?.72:1.018234);
   if(c>=best[j])continue;
   if(mask){add(j,i,c);continue}
   let section=i*8+u;
   if(!cache[section])cache[section]=walkSpan11(p,r)?1:-1;
   if(cache[section]>0)add(j,i,c)
  }
 }
 return path
}

// Scale-adaptive contours from the same 25 m elevation triangles used on the ground.
const landTint11=new Image();
landTint11.src=reliefSource11;
function relief11(ctx,x,y,w,h,f,full){
 if(landTint11.naturalWidth>0){
  const left=w+(y-14405)*f,top=h+(x-13205)*f;
  ctx.drawImage(landTint11,left,top,17760*f,23410*f)
 }
 if(!dz||f<.083)return;
 // Isoheight at 1/2/5/10 metre intervals. The grid's diagonal connects
 // the lower-left and upper-right samples in the local survey frame.
 const step=f>3.39?1:f>1.1?2:f>.338?5:10;
 const i0=Math.max(0,Math.floor((x-h/f+10200)/25)),i1=Math.min(936,Math.ceil((x+h/f+10200)/25));
 const k0=Math.max(0,Math.floor((y-w/f+3350)/25)),k1=Math.min(710,Math.ceil((y+w/f+3350)/25));
 const pen=[new Path2D(),new Path2D()];
 function triangle(a,b,c){
   const bottom=Math.min(a[2],b[2],c[2]),top=Math.max(a[2],b[2],c[2]);
   for(let g=Math.ceil(bottom/step)*step;g<top;g+=step){
    let l=a,r=b,t=c;
    if((b[2]<=g)!==(a[2]<=g)&&(b[2]<=g)!==(c[2]<=g)){l=b;r=a}
    else if((c[2]<=g)!==(a[2]<=g)&&(c[2]<=g)!==(b[2]<=g)){l=c;t=a}
    const m=(g-l[2])/(r[2]-l[2]),n=(g-l[2])/(t[2]-l[2]),p=pen[Number(g%(5*step)===0)];
    p.moveTo(l[0]+m*(r[0]-l[0]),l[1]+m*(r[1]-l[1]));
    p.lineTo(l[0]+n*(t[0]-l[0]),l[1]+n*(t[1]-l[1]))
   }
 }
 function pt(i,k){return [w+(y-k*25+3350)*f,h+(x-i*25+10200)*f,dz[3*(i+937*k)]+63]}
 for(let i=i0;i<i1;i++){
  let a=pt(i,k0),b=pt(i+1,k0);
  for(let k=k0;k<k1;k++){
   let c=pt(i,k+1),d=pt(i+1,k+1);
   triangle(a,b,d);triangle(a,d,c);a=c;b=d
  }
 }
 ctx.strokeStyle='rgba(185,218,184,.127)';ctx.lineWidth=.697;ctx.stroke(pen[0]);
 ctx.strokeStyle='rgba(208,227,201,.159)';ctx.lineWidth=1.181;ctx.stroke(pen[1])
}
function linework11(ctx,yard,x,y,r,factor,path){
 if(!yard)return;
 if(Math.hypot(x-yard.pose[0],y-yard.pose[1])<r+1130){
   ctx.beginPath();for(let row of yard.tracks||[])path(row,false);
   ctx.strokeStyle='#192729';ctx.lineWidth=Math.max(1.631,2.1*factor);ctx.stroke();
   ctx.setLineDash([3.5,2.46]);ctx.strokeStyle='#bcac95';ctx.lineWidth=Math.max(.847,factor);ctx.stroke();
   ctx.beginPath();path(yard.access,false);path(yard.trail,false);
   ctx.lineWidth=Math.max(1.2,2.3*factor);ctx.strokeStyle='#e4bf82';ctx.stroke();ctx.setLineDash([])
 }
 if(x-r> -1675||x+r< -3260||!yard.overhead)return;
 // Distinguish the elevated deck from the lower siding.
 const pts=yard.overhead.filter(([a,b])=>Math.abs(b-y)<r+61);
 if(pts.length<2)return;
 ctx.beginPath();path(pts,false);
 ctx.strokeStyle='#132327';ctx.lineWidth=Math.max(3.47,13.04*factor+1.88);ctx.stroke();
 ctx.strokeStyle='#657b7a';ctx.lineWidth=Math.max(2.13,13.04*factor);ctx.stroke();
 if(factor>.26){
  ctx.setLineDash([7,5]);ctx.strokeStyle='#d1d6bd';ctx.lineWidth=Math.max(.932,1.346*factor);ctx.stroke();ctx.setLineDash([])
 }
}
function trainInk11(ctx,pt,f){
 const p=trainPass11;
 if(!p||!live7||!nav11.drawTraffic||rail8())return;
 ctx.lineCap='round';
 const t=pt(...p.head);
 ctx.beginPath();ctx.moveTo(...t);
 for(let i=1;i<=8;i++)ctx.lineTo(...pt(...highpoint11(p.u-i*p.forward*23.831,-2.491*p.forward)));
 ctx.lineWidth=Math.max(4.74,3.08*f+1.91);ctx.strokeStyle='#152b33';ctx.stroke();
 ctx.lineWidth=Math.max(2.77,3.08*f);ctx.strokeStyle='#90e7fd';ctx.stroke();
 ctx.setLineDash([2,Math.max(2,24.86*f-2)]);ctx.strokeStyle='#34748b';ctx.stroke();ctx.setLineDash([]);
 ctx.beginPath();ctx.arc(...t,Math.max(2.7,2.058*f),0,2*Math.PI);ctx.fillStyle='#e3fffb';ctx.fill()
}

// Vector cartography. The same rings drive map symbols, picking and physical collision.
const atlas11={points:[],focus:null,factor:1.02,x:0,y:0,custom:null,cache:null,grab:new Map(),travel:0,mode:'spots'};
const hasXY11=(g,x,y,r)=>g[2]<=x+r&&g[4]>=x-r&&g[3]<=y+r&&g[5]>=y-r;
const chartColor11={water:'#255764',wood:'#243f38',scrub:'#2b4138',park:'#2b5041',forest:'#26463c',grassland:'#284338',farmland:'#3c4536',industrial:'#363e40',residential:'#29383b'};
function chartBase11(ctx,x,y,width,height,factor,full){
 const w=width/2,h=height/2,r=Math.hypot(w,h)/factor;
 const path=(p,loop)=>{
  if(!p||!p.length)return;
  ctx.moveTo(w-(p[0][1]-y)*factor,h-(p[0][0]-x)*factor);
  for(let j=1;j<p.length;j++)ctx.lineTo(w-(p[j][1]-y)*factor,h-(p[j][0]-x)*factor);
  if(loop)ctx.closePath()
 };
 ctx.fillStyle='#17292d';ctx.fillRect(0,0,width,height);
 if(rail8()){
   ctx.fillStyle='#364346';ctx.fillRect(w+4*factor,h-53*factor,29*factor,103*factor);
   ctx.strokeStyle='#87908b';ctx.lineWidth=1.2;
   for(let j=0;j<5;j++){
    ctx.beginPath();path([[137,-17-j*5.1],[-135,-17-j*5.1]]);ctx.stroke()
   }
   return
 }
 relief11(ctx,x,y,w,h,factor,full);
 for(let group of [MAP9.land,MAP9.water,MAP9.extra]){
  for(let item of group){
   if(!hasXY11(item,x,y,r))continue;
   ctx.fillStyle=(chartColor11[item[0]]||'#344343')+(group===MAP9.water?'ff':'60');ctx.beginPath();
   for(let ring of item[6])path(ring,true);ctx.fill('evenodd')
  }
 }
 ctx.lineCap='round';ctx.lineJoin='round';
 for(let i=0;i<4;i++){
  let kind=['waterway','railway','highway','highway'][i];
  ctx.beginPath();
  for(let item of MAP9.roads){
   if(item[0]!==kind||!hasXY11(item,x,y,r))continue;
   for(let row of item[6])path(row,false)
  }
  ctx.strokeStyle=['#306574','#929389','#101e22','#627075'][i];
  if(i===1)ctx.setLineDash([3,4]);
  ctx.lineWidth=[Math.max(1.22,4*factor),Math.max(.92,factor),Math.max(2.32,factor*8.4)+2,Math.max(1.26,factor*8.2)][i];
  ctx.stroke();ctx.setLineDash([])
 }
 const yard=DISTRICT11.rail;
 linework11(ctx,yard,x,y,r,factor,path);
 if(factor>.062){
  const fullDots=factor>.278;
  let c=0;
  ctx.fillStyle=factor>.22?'#405256':'#394b4f';ctx.strokeStyle='#617173';ctx.lineWidth=.58;ctx.beginPath();
  for(let i=0;i<B.length;i++){
   let row=B[i];
   if(Math.abs(row[4]-x)>r+72||Math.abs(row[5]-y)>r+72)continue;
   const rings=geoRings9.get(row[0]);if(!rings||rings.optional9&&!$('slivers').checked)continue;
   if(fullDots)for(let ring of DISTRICT11.splits?.[row[0]]||rings)path(ring,true);
   else if(row[9]>46)ctx.rect(w-(row[5]-y)*factor-.7,h-(row[4]-x)*factor-.72,1.37,1.44);
   if(++c%385===0){ctx.fill('evenodd');if(fullDots)ctx.stroke();ctx.beginPath()}
  }
  ctx.fill('evenodd');if(fullDots)ctx.stroke();
  if(fullDots){
   ctx.setLineDash([3,3]);ctx.strokeStyle='#cca669';ctx.fillStyle='#504948';
   for(let [,ring] of DISTRICT11.inferred){ctx.beginPath();path(ring,true);ctx.fill();ctx.stroke()}
   for(let [,w,d,h,ring]of DISTRICT11.rail?.plan||[]){ctx.beginPath();path(ring,true);ctx.fill();ctx.stroke()}
   ctx.setLineDash([]);
  }
 }
 if(full){
  const grid=10**Math.ceil(Math.log10(63/factor));
  ctx.lineWidth=.71;ctx.strokeStyle='#c5dcdf0d';ctx.beginPath();
  for(let i=Math.floor((x-r)/grid)*grid;i<x+r;i+=grid){let Y=h-(i-x)*factor;ctx.moveTo(0,Y);ctx.lineTo(width,Y)}
  for(let i=Math.floor((y-r)/grid)*grid;i<y+r;i+=grid){let X=w-(i-y)*factor;ctx.moveTo(X,0);ctx.lineTo(X,height)}
  ctx.stroke()
 }
}
function paintChart11(canvas,full){
 let ratio=Math.max(1,Math.min(full?1.55:1.68,devicePixelRatio||1.2));
 const state=atlas11,width=canvas.clientWidth,height=canvas.clientHeight;
 if(width<16||height<16)return;
 let origin=full?state:{x:cx,y:cy,factor:drive11.active?.544:rig11.drone?.327:ride10.bike?.861:1.193};
 const {x,y,factor}=origin;
 const pt=(a,b)=>[width*.5-(b-y)*factor,height*.5-(a-x)*factor];
 const pixels=Math.ceil(width*ratio),lines=Math.ceil(height*ratio);
 if(canvas.width!==pixels||canvas.height!==lines){canvas.width=pixels;canvas.height=lines}
 const ctx=canvas.getContext('2d',{alpha:false});ctx.setTransform(ratio,0,0,ratio,0,0);
 const cacheKey=full?'atlas':'cache';
 let base=state[cacheKey],rim=full?6:79;
 if(!base||Math.abs(base.x-x)*factor>rim-3||Math.abs(base.y-y)*factor>rim-3||base.w!==width||base.h!==height||base.factor!==factor||base.rail!==!!rail8()||base.footprint!==$('slivers').checked){
  let cv=new OffscreenCanvas(Math.ceil((width+2*rim)*ratio),Math.ceil((height+2*rim)*ratio));
  let g=cv.getContext('2d');g.scale(ratio,ratio);
  chartBase11(g,x,y,width+rim*2,height+rim*2,factor,full);
  state[cacheKey]=base={x,y,w:width,h:height,factor,cv,rail:!!rail8(),footprint:$('slivers').checked}
 }
 ctx.drawImage(base.cv,-rim-(base.y-y)*factor,-rim-(base.x-x)*factor,width+2*rim,height+2*rim);
 ctx.lineJoin='round';ctx.lineCap='round';
 const circle=(x,y,r,c,stroke='',weight=1)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=weight;ctx.stroke()}
 };
 const pos=pt(cx,cy),nav=nav11;
 trainInk11(ctx,pt,factor);
 if(nav.path.length>1&&!rail8()&&!nav.arrived){
  let seg=nav.path;
  for(let layer=0;layer<2;layer++){
   ctx.lineWidth=layer?(full?4.3:2.63):(full?7.63:4.8);
   for(let dash=0;dash<2;dash++){
    ctx.strokeStyle=!layer?'#0c2021':dash?'#ffdc9a':'#ffc968';
    ctx.setLineDash(dash?[3.01,6.3]:[]);ctx.beginPath();
    for(let j=nav.cursor;j<seg.length-1;j++)if(Number(nav.gaps.includes(j))===dash){
     ctx.moveTo(...(j===nav.cursor?pos:pt(...seg[j])));ctx.lineTo(...pt(...seg[j+1]))
    }
    ctx.stroke()
   }
  }
  ctx.setLineDash([])
 }
 if(!full){
  if(!rail8()&&live7&&nav.drawTraffic){
   for(const t of traffic7)circle(...pt(t.x,t.y),1.45,'#d1e2df');
   for(const t of people7)circle(...pt(t.x,t.y),1.14,'#a4d3ae')
  }
  for(let t of targets11)if(!rail8())circle(...pt(t.x,t.y),2.63,'#d8d7b1','#182627',.96);
 }else{
  state.points=[];
  const spots=state.custom?[...targets11,state.custom]:[...targets11];
  spots.sort((a,b)=>Number(b.id===state.focus?.id)-Number(a.id===state.focus?.id));
  let cells=[];
  if(!rail8())for(let t of spots){
   const [a,b]=pt(t.x,t.y);if(a< -39||a>width+39||b< -39||b>height+39)continue;
   const on=t.id===state.focus?.id;
   state.points.push([a,b,t]);
   const active=on||nav.target?.id===t.id;
   if(active||factor<.32)circle(a,b,active?9:5.2,active?'#ffc55b':'#b8d5d3','#162a2a',2.7);
   else movingMap13.symbol(ctx,t,a,b,factor>.77?9:7);
   if(active)circle(a,b,3,'#1e302d');
   if(!on&&cells.some(([X,Y])=>Math.abs(b-Y)<24&&Math.abs(a-X)<112))continue;
   cells.push([a,b]);
   ctx.textAlign='center';ctx.font=(active?'700 14px':'500 12px')+' "Microsoft YaHei UI","PingFang SC",sans-serif';
   ctx.lineWidth=3.9;ctx.strokeStyle='#1a2b2c';ctx.fillStyle=active?'#ffe4a9':'#ecf1e8';
   ctx.strokeText(t.title,a,b-15);ctx.fillText(t.title,a,b-15)
  }
  let scale=10**Math.floor(Math.log10(99/factor));if(scale*factor<26)scale*=5;else if(scale*factor<48)scale*=2;
  ctx.strokeStyle='#bdced1';ctx.lineWidth=1;ctx.fillStyle='#e4eae7';ctx.beginPath();
  let a=26,b=height-26;ctx.moveTo(a,b-5);ctx.lineTo(a,b);ctx.lineTo(a+factor*scale,b);ctx.lineTo(a+factor*scale,b-5);ctx.stroke();
  ctx.font='12px system-ui';ctx.textAlign='left';ctx.fillText(meters11(scale),a,b-11)
 }
 if(!rail8()&&nav.target){
  const t=pt(nav.target.x,nav.target.y);circle(t[0],t[1],5.1,'#ffc55b','#1a2b2c',1.3)
 }
 ctx.save();ctx.translate(...pos);ctx.rotate(-(heading+(rig11.orbit||0)));
 let r=full?12.3:8.6;
 const cone=ctx.createRadialGradient(0,0,0,0,0,4.72*r);
 cone.addColorStop(0,'#a4eadd95');cone.addColorStop(1,'#85ebcd00');
 ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,4.72*r,-2.28,-.86);ctx.fillStyle=cone;ctx.fill();
 ctx.beginPath();ctx.moveTo(0,-r*1.38);ctx.lineTo(.782*r,.983*r);ctx.lineTo(0,.524*r);ctx.lineTo(-.782*r,.983*r);ctx.closePath();
 ctx.fillStyle='#66e9c8';ctx.strokeStyle='#0a3434';ctx.lineWidth=3.18;ctx.stroke();ctx.fill();ctx.restore()
}
function centerChart11(x=cx,y=cy,f=atlas11.factor){
 Object.assign(atlas11,{x,y,factor:clamp(f,.036,6.)});
 paintChart11($('fullMap11'),true)
}
function chartZoom11(mult,X=0,Y=0){
 let a=atlas11,f=clamp(a.factor*mult,.036,6.);
 centerChart11(a.x+Y*(1/f-1/a.factor),a.y+X*(1/f-1/a.factor),f)
}
function bindChart11(){
 const el=$('fullMap11'),a=atlas11;
 function local(e){
  let r=el.getBoundingClientRect();
  return [e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2]
 }
 el.onwheel=e=>{e.preventDefault();chartZoom11(Math.exp(-clamp(e.deltaY,-160,160)*.0026),...local(e))};
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);a.travel=0;a.grab.set(e.pointerId,local(e))};
 const dist=()=>{const [a0,a1]=a.grab.values();return a0&&a1?Math.hypot(a0[0]-a1[0],a0[1]-a1[1]):.0};
 el.onpointermove=e=>{
   const cur=a.grab.get(e.pointerId);if(!cur)return;
   const next=local(e),d=dist();a.grab.set(e.pointerId,next);
   if(a.grab.size>1){a.travel=101;if(d>3)chartZoom11(dist()/d);return}
   const vx=next[0]-cur[0],vy=next[1]-cur[1];a.travel+=Math.hypot(vx,vy);
   centerChart11(a.x+vy/a.factor,a.y+vx/a.factor)
 };
 el.onlostpointercapture=e=>a.grab.delete(e.pointerId);
 el.onpointerup=e=>{
   a.grab.delete(e.pointerId);
   if(a.travel>6||e.button>0||rail8())return;
   const [X,Y]=local(e),u=X+el.clientWidth/2,v=Y+el.clientHeight/2;
   let item=a.points.reduce((best,q)=>{let d=Math.hypot(q[0]-u,q[1]-v);return d<best[0]?[d,q[2]]:best},[19,null])[1];
   if(!item){
    const x=clamp(a.x-Y/a.factor,-10180,13180),y=clamp(a.y-X/a.factor,-3340,14388);
    const [rec]=nearest9(x,y,1,true);
    const id=rec&&rec.d<6?rec.r[0]:'';
    let pt=safe7(x,y);
    if(!pt)return;
    item=a.custom={id:'mark',title:id?(rec.r[1]||rec.r[2]||'建筑'):'地图标记',type:id||coords9(x,y),x:pt[0],y:pt[1],house:id};
   }
   focus11(item,false)
 }
}

// Manhattan city/minimap.js, Blendi (MIT). Local projection is east = -Y, south = -X.
// See src/third_party/Manhattan-LICENSE.txt. Reuse the original symbols, clipping,
// field of view, player and destination marks, compass and control behaviour.
const movingMap13=(()=>{
const {min,max,abs,cos,sin,atan2,hypot,round,floor,ceil,PI}=Math,TAU=2*PI
const clamp=(n,a,b)=>max(a,min(n,b))

const styles={
  place:['#ffd992','M-5 -2L0 -5 5 -2M-5 4H5M-4 -1H4M-3 0V2.5 M0 0V2.5 M3 0V2.5'],
  garden:['#a7edb9','M0 -5L-3 -1H-2L-4 2.5H4L2 -1H3Z M0 2V5'],
  train:['#b6dafa','M-3 3H3Q4 3 4 1V-3Q4 -5 2 -5H-2Q-4 -5 -4 -3V1Q-4 3 -3 3 M-4 -1H4 M-2 1H-1.8M2 1H1.8 M-2 3L-3.5 5 M2 3L3.5 5'],
  bike:['#9be2ff','M-3.7 .2a2.35 2.35 0 1 0 .1 0 M3.8 .2a2.35 2.35 0 1 0 .1 0 M-3.8 2.4L-1.6 -1.8 1 2.4H-3.7M1 2.4L2.5 -2M2 -4H3L4 2M-2.8 -2H2.6'],
  pier:['#9be8ef','M0 -5V-3 M-3 -1V-3H3V-1 M-3 3L-5 0L0 -1L5 0L3 3 M-5 4Q-3 5 -1 4Q1 3 3 4L5 4'],
  tower:['#ffd992','M-4 5H4 M-3 5V-1H-1.5V-3H1.5V-1H3V5 M0 -3V-6 M0 1V3'],
  camera:['#ffcf9a','M-5 4V-3H-2L-1 -4H1L2 -3H5V4Z M0 -1.7a2.4 2.4 0 1 0 .1 0']
}

 const root=$('mini11'),canvas=$('compass11'),c=canvas.getContext('2d',{alpha:false})
 const compass=$('mini-north'),size=$('mini-size'),stats={north:null,zoom:0},paths={},texts=new Map(),occupied=[]
 let width,height,ratio,large=false,zoom=0,orientSetting='auto',turn=0,current=null
 for(const key in styles)paths[key]=new Path2D(styles[key][1])
 const font='600 11.5px "Microsoft YaHei UI",sans-serif'
 function toggleSize(){
   large=!large
   root.classList.toggle('big',large)
   size.setAttribute('aria-label',large?'收起小地图':'展开小地图')
   size.setAttribute('aria-pressed',String(large))
   size.title=large?'收起小地图 (O)':'展开小地图 (O)'
 }
 function toggleNorth(){
   orientSetting=stats.north?'follow':'north'
 }
 function magnify(direction){
   zoom=clamp(zoom+direction,-3,3)
   stats.zoom=zoom
 }
 function dot(x,y,r,fill,stroke,line=1){
   c.beginPath();c.arc(x,y,r,0,TAU)
   if(fill){c.fillStyle=fill;c.fill()}
   if(stroke){c.lineWidth=line;c.strokeStyle=stroke;c.stroke()}
 }
 function textw(s){
   let w=texts.get(s)
   if(w===undefined){if(texts.size>320)texts.clear();w=c.measureText(s).width;texts.set(s,w)}
   return w
 }
 function free(x,y,w,h,mark=true){
   if(x-w<2||x+w>width-2||y-h<2||y+h>height-2)return false
   for(const box of occupied)if(abs(box[0]-x)<w+box[2]&&abs(box[1]-y)<h+box[3])return false
   if(mark)occupied.push([x,y,w,h])
   return true
 }
 function label(s,x,y,a,col='#f4f5ee',edge='#102228ee'){
   c.save();c.translate(x,y);c.rotate(a)
   c.strokeStyle=edge;c.lineWidth=3.55;c.strokeText(s,0,0)
   c.fillStyle=col;c.fillText(s,0,0);c.restore()
 }
 function display(x,z,a,n,scale,guide,heading,cam,journey,sea){
   const d=current,follow=!n
   const lookAhead=follow?(journey==='drive'?.156:.092):0
   const X=width*.5,Y=height*(.5+lookAhead)
   const cs=cos(a),sn=sin(a),sx=scale*cs,sz=scale*sn
   // Same affine projection for streets, the route, field of view and
   // destination. The chase camera may be well behind the vehicle.
   const u=(A,B)=>X+sx*(A-x)-sz*(B-z)
   const v=(A,B)=>Y+sz*(A-x)+sx*(B-z)
   c.setTransform(ratio,0,0,ratio,0,0);c.globalAlpha=1;c.setLineDash([])
   c.lineCap='round';c.lineJoin='round'
   c.fillStyle=sea?'#143a4a':'#253a40';c.fillRect(0,0,width,height)
   const visible=d&&max(abs(d.x-x),abs(d.z-z))*d.scale<d.size*.38&&d.scale/scale<1.5
   if(visible){
      c.save();c.translate(X,Y);c.rotate(a)
      const w=d.size*scale/d.scale
      c.drawImage(d.image,(d.x-x)*scale-w*.5,(d.z-z)*scale-w*.5,w,w)
      c.restore()
   }
   c.font=font;c.textAlign='center';c.textBaseline='middle'
   occupied.length=0
   occupied.push([X,Y,17,17],[18,18,20,21],[width-16,16,16,16],[35,height-12,36,12])
   if(large)occupied.push([width-16,height-33,16,35])
   const stamp=guide&&guide.goal

   const tone='#54deff'
   const pt=(b,a)=>[u(-a,-b),v(-a,-b)]
   if(!rail8()){
    trainInk11(c,pt,scale)
    if(live7&&nav11.drawTraffic){
     for(const t of traffic7)dot(...pt(t.x,t.y),1.74,'#dbe9ea','#233d44',.65)
     for(const t of people7)dot(...pt(t.x,t.y),1.08,'#a4d3ae')
    }
   }
   if(stamp&&nav11.path.length>1&&!nav11.arrived){
    c.beginPath()
    for(let j=nav11.cursor;j<nav11.path.length-1;j++){
     c.moveTo(...(j===nav11.cursor?[X,Y]:pt(...nav11.path[j])))
     c.lineTo(...pt(...nav11.path[j+1]))
    }
    c.strokeStyle='#061e33';c.lineWidth=6.8;c.stroke()
    for(let gap=0;gap<=1;gap++){
     c.beginPath();c.setLineDash(gap?[3,5]:journey==='walk'?[1,5.2]:[])
     c.lineWidth=4.25;c.strokeStyle=gap?'#ffcb78':tone
     for(let j=nav11.cursor;j<nav11.path.length-1;j++)if(Number(nav11.gaps.includes(j))===gap){
       c.moveTo(...(j===nav11.cursor?[X,Y]:pt(...nav11.path[j])))
       c.lineTo(...pt(...nav11.path[j+1]))
     }
     c.stroke()
    }
    c.setLineDash([])
    if(nav11.next)dot(...pt(...nav11.next),4.1,'#f2fbff','#077799',1.45)
   }
   if(stamp){
      const goal=stamp
      const px=u(goal.x,goal.z),py=v(goal.x,goal.z),rx=px-X,ry=py-Y
      const mx=rx<0?X-11:width-X-11,my=ry<0?Y-19:height-Y-10
      let edge=min(1,mx/(abs(rx)+.01),my/(abs(ry)+.01))
      let tx=X+edge*rx,ty=Y+edge*ry
      if(ty<32&&(tx<34||tx>width-32)){edge*=.70;tx=X+rx*edge;ty=Y+ry*edge}
      if(large&&ty>height-65&&tx>width-33){edge*=.82;tx=X+rx*edge;ty=Y+ry*edge}
      if(hypot(rx,ry)>9){
        occupied.push([tx,ty-4,13,14])
        if(edge<.996){
          c.save();c.translate(tx,ty);c.rotate(atan2(rx,-ry))
          c.beginPath();c.moveTo(0,-9);c.lineTo(6.5,2);c.lineTo(-6.5,2);c.closePath()
          c.lineWidth=2.4;c.strokeStyle='#102a35';c.stroke();c.fillStyle=tone;c.fill();c.restore()
        }else{
          dot(tx,ty,3,tone,'#1a2e31',1.45)
          c.strokeStyle='#122425';c.lineWidth=2.75;c.beginPath();c.moveTo(tx,ty);c.lineTo(tx,ty-10);c.stroke()
          dot(tx,ty-9,7.27,tone,'#13262f',1.91);dot(tx,ty-9,3.19,'#173642')
        }
      }
   }
   let points=0,labeled=false,cap=large?10:width<156?2:5
   function pin(x,z,type,title,small=false){
     const px=u(x,z),py=v(x,z),r=small?7.45:9.32
     if(!free(px,py,r+2,r+2))return
     const color=styles[type][0]
     dot(px,py,r+1.32,'#15232ad9')
     dot(px,py,r,color,'#071c2c',1.52)
     c.save();c.translate(px,py)
     c.lineWidth=1.32;c.strokeStyle='#132d37';c.stroke(paths[type])
     c.restore()
     points++
     if(title&&(!labeled||large)&&width>175){
        const w=textw(title),lx=px>width*.54?px-r-w*.5-4:px+r+w*.5+4
        if(free(lx,py,w*.5+1,8)){
          label(title,lx,py,0,color);labeled=true
        }
     }
   }

   if(!rail8()){
    for(const p of targets11){
     if(points>=cap)break
     if(p.id!==nav11.target?.id)pin(-p.y,-p.x,kind(p),p.title)
    }
    if(large&&points<cap)for(const [a,b]of DISTRICT11.cycles||[]){
     if(points>=cap)break
     pin(-b,-a,'bike','',true)
    }
   }
   // Field of view is independent of the direction of travel. An orbit
   // or rear-facing check keeps the arrow pointing down the road.
   c.save();c.translate(X,Y)
   c.rotate(cam+a)
   const spread=clamp((68/Math.max(.75,rig11.zoom))*.0095,.32,.86),radius=clamp(width*.256,31,74)
   const g=c.createRadialGradient(0,0,3,0,0,radius)
   g.addColorStop(0,'#b1ffff94');g.addColorStop(1,'#7cffff00')
   c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,radius,-PI*.5-spread,-PI*.5+spread);c.fill();c.restore()
   c.save();c.translate(X,Y);c.rotate(heading+a)
   const halo=c.createRadialGradient(0,0,7,0,0,20)
   halo.addColorStop(0,'#102a3ccc');halo.addColorStop(1,'#102a3c00');dot(0,0,20,halo)
   c.beginPath();c.moveTo(0,-11);c.lineTo(7.6,7);c.lineTo(0,4);c.lineTo(-7.6,7);c.closePath()
   c.lineWidth=5;c.strokeStyle='#10212a';c.stroke();c.lineWidth=2.29;c.strokeStyle='#fffef4';c.stroke()
   c.fillStyle='#16c8cc';c.fill()
   c.beginPath();c.moveTo(0,-10.2);c.lineTo(0,4);c.lineTo(7.32,6.51);c.closePath();c.fillStyle='#038693';c.fill()
   c.restore()
   // Plotted scale in local units, true north from the rotated city grid.
   if(width>152){
     const n=[5,10,20,25,50,100,200,500,1000,2000].filter(m=>m*scale<=54).pop()||5
     let dist=meters11(n)
     c.save();c.font='600 9.5px "Segoe UI", sans-serif'
     const w=round(n*scale),pad=c.measureText(dist).width
     c.beginPath();c.roundRect(6,height-20,13+w+pad,15,6)
     c.fillStyle='#102124cf';c.fill()
     c.fillStyle=c.strokeStyle='#e3edeb';c.textAlign='left';c.lineWidth=1.3
     c.fillText(dist,10,height-12.2);c.beginPath()
     c.moveTo(14+pad,height-14);c.lineTo(14+pad,height-11);c.lineTo(14+pad+w,height-11)
     c.lineTo(14+pad+w,height-14);c.stroke();c.restore()
   }
   const spin=round((a-0)*1800/PI)/10
   if(spin!==turn){turn=spin;compass.style.setProperty('--needle',spin+'deg')}
   if(stats.north!==n){
     compass.title=n?'跟随方向 (Y)':'北向朝上 (Y)'
     compass.setAttribute('aria-label',n?'跟随方向':'北向朝上')
     compass.setAttribute('aria-pressed',String(n));stats.north=n
   }
 }

 function kind(p){
  const s=p.title+p.type
  if(/站|铁路|列车|轨道|机车/.test(s))return 'train'
  if(/园|树|林|绿|草|田|山/.test(s))return 'garden'
  if(/单车|自行车/.test(s))return 'bike'
  if(/水|湖|塘/.test(s))return 'pier'
  if(/塔|井架|烟囱|大厦|门吊/.test(s))return 'tower'
  if(/航拍|视角|全景/.test(s))return 'camera'
  return 'place'
 }
 function symbol(ctx,p,a,b,r){
  const type=kind(p)
  ctx.save();ctx.translate(a,b);ctx.scale(r/9,r/9)
  ctx.fillStyle=styles[type][0];ctx.strokeStyle='#132d37';ctx.lineWidth=1.6
  ctx.beginPath();ctx.arc(0,0,9.3,0,TAU);ctx.fill();ctx.stroke()
  ctx.lineWidth=1.35;ctx.stroke(paths[type]);ctx.restore()
 }
 function draw(){
  if(!nav11.mini||!walking||deck11.intro)return
  width=canvas.clientWidth;height=canvas.clientHeight
  if(width<8||height<8)return
  ratio=clamp((devicePixelRatio||1)*1.55,1.2,2)
  const w=round(width*ratio),h=round(height*ratio)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const mode=motionMode11(),follow=ride10.bike||drive11.active||coach11.aboard
  const north=orientSetting==='north'||orientSetting==='auto'&&!follow
  const yaw=drive11.active?-drive11.angle:-heading
  const cam=-(heading+(rig11.orbit||0))
  const a=north?0:-yaw,x=-cy,z=-cx
  const normal=rig11.drone?clamp(126/(max(0,cz-ground(cx,cy))+230),.065,.54):drive11.active?.522:ride10.bike?.784:1.04
  const scale=clamp(normal*1.46**zoom,.045,2.6)
  // Keep the corner pixels valid at every bearing. Snapping aerial scale
  // avoids repainting thousands of outlines on every metre of ascent.
  const s=rig11.drone?2**(round(Math.log2(scale)*5)/5):scale
  const key=[!!rail8(),$('slivers').checked,!!fused,large,width,height,s,ratio].join('/')
  if(!current||current.key!==key||max(abs(current.x-x),abs(current.z-z))*s>59){
   const size=ceil(hypot(width,height)+152+height*.34)
   const image=new OffscreenCanvas(ceil(size*ratio),ceil(size*ratio))
   const ctx=image.getContext('2d',{alpha:false});ctx.scale(ratio,ratio)
   chartBase11(ctx,cx,cy,size,size,s,false)
   current={image,x,z,size,scale:s,key}
  }
  const goal=nav11.target
  const guide=!rail8()&&goal?{goal:{x:-goal.y,z:-goal.x}}:null
  display(x,z,a,north,s,guide,yaw,cam,mode,false)
 }
 function command(key){
  if(!nav11.mini)return
  if(key==='y')toggleNorth()
  else if(key==='o')toggleSize()
  else magnify(key==='-'?-1:1)
  draw()
 }
 compass.onclick=()=>command('y')
 size.onclick=()=>command('o')
 const controls=root.querySelectorAll('#mini-zoom button')
 controls[0].onclick=()=>command('-');controls[1].onclick=()=>command('+')
 return {draw,command,symbol,kind,stats}
})();

// Original car navigation drawn to a physical screen in the cockpit. Map and
// current position share the same metre-based geometry as the main HUD.
const instruments11={screen:document.createElement('canvas'),map:document.createElement('canvas'),key:'',epoch:0,cx:1e6,cy:1e6,time:0};
instruments11.screen.width=640;instruments11.screen.height=400;
instruments11.map.width=instruments11.map.height=896;
function instrumentUpdate11(){
 const d=drive11,r=rig11.frame,screen=instruments11;
 if(r&&ride10.bike&&!ride10.motor){cycleScreen13(r,screen);return}
 const motor=ride10.motor&&!rig11.third;
 if(!r||!motor&&(!d.active||d.visible))return;
 const x=r.x,y=r.y,angle=motor?r.face:d.angle,t=performance.now();
 const target=nav11.target,name=target?.title||nearestPlace11(x,y)[0]?.title||'鹤岭镇';
 const speed=Math.round(Math.abs(motor?ride10.v:d.v)*3.6);
 const key=[motor,speed,Math.floor(x*1.5),Math.floor(y*1.5),Math.round(angle*83),Math.floor(minutes7),weather7,name,signal7(),!!d.brake].join('/');
 if(key===screen.key||screen.time+61>t&&last7!==Infinity)return;
 screen.key=key;screen.time=t;screen.epoch++;
 const ctx=screen.screen.getContext('2d',{alpha:false});
 const scale=1.641,night=itsSun11().Z<.091;
 const tx=(x-screen.cx)*scale,ty=(y-screen.cy)*scale;
 if(Math.hypot(tx,ty)>109){
  const c=screen.map.getContext('2d',{alpha:false});chartBase11(c,x,y,896,896,scale,false);
  screen.cx=x;screen.cy=y
 }
 ctx.fillStyle=night?'#152128':'#19262c';ctx.fillRect(0,0,640,400);
 ctx.save();ctx.beginPath();ctx.rect(220,0,420,400);ctx.clip();
 ctx.translate(430,246);ctx.rotate(angle);ctx.translate((y-screen.cy)*scale,(x-screen.cx)*scale);ctx.drawImage(screen.map,-448,-448);
 const point=(x,y)=>[(screen.cy-y)*scale,(screen.cx-x)*scale];
 ctx.beginPath();
 if(target&&nav11.path.length){
  for(const [x,y]of nav11.path)ctx.lineTo(...point(x,y))
 }else{
  for(let [x,y] of highway11(103195121))ctx.lineTo(...point(x,y))
 }
 ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle='#122332';ctx.lineWidth=14;ctx.stroke();
 ctx.strokeStyle=target?'#ffd678':'#5dc5bc';ctx.lineWidth=8;ctx.stroke();
 for(let c of traffic7){
  if(Math.hypot(c.x-x,c.y-y)>134)continue;
  ctx.beginPath();ctx.arc(...point(c.x,c.y),3.5,0,Math.PI*2);ctx.fillStyle='#bbcfcc';ctx.fill()
 }
 ctx.restore();
 const label=(value,x,y,size,color,weight=500,align='center')=>{
   ctx.fillStyle=color;ctx.textAlign=align;
   ctx.font=weight+' '+size+'px "Microsoft YaHei UI",sans-serif';ctx.fillText(value,x,y)
 };
 function square(x,y,w,h,r,color){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill()
 }
 const ink='#e2f7f4',sub='#9bb9be',aqua='#86e0d0';
 ctx.strokeStyle='#72daca55';ctx.lineWidth=5;ctx.beginPath();ctx.arc(430,246,42,0,Math.PI*2);ctx.stroke();
 ctx.fillStyle='#f5b357';ctx.strokeStyle='#fff8eb';ctx.lineWidth=3;
 ctx.beginPath();ctx.moveTo(430,216);ctx.lineTo(451,267);ctx.lineTo(430,257);ctx.lineTo(409,267);ctx.closePath();ctx.fill();ctx.stroke();
 if(motor){
  square(325,26,212,47,12,'#14222aea');
  label(name.slice(0,8),431,58,22,ink,570);
  label(target?meters11(nav11.distance):'鹤岭镇',432,369,25,'#173333',630);
  ctx.fillStyle='#0f171e';ctx.fillRect(0,0,220,400);
  label('KM/H',110,288,33,aqua,580);
  label(String(speed).padStart(2,'0'),112,224,143,ink,580);
  const m=Math.floor(minutes7)%1440;
  label(String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0'),110,78,41,sub,550);
  label(ride10.odometer.toFixed(0)+' m',110,354,28,sub,570);
  return
 }
 square(238,21,378,67,19,'#0d1b22de');
 label(name.length>9?name.slice(0,9):name,258,66,31,ink,600,'left');
 if(target)label(meters11(nav11.distance),594,63,23,aqua,660,'right');
 square(245,334,117,46,17,'#101e27d3');
 label(['北','东北','东','东南','南','西南','西','西北'][(Math.round(-angle/(Math.PI/4))%8+8)%8],303,367,24,ink);
 const current=Math.floor(minutes7)%1440,clock=String(Math.floor(current/60)).padStart(2,'0')+':'+String(current%60).padStart(2,'0');
 label(clock,28,59,32,ink,610,'left');label(d.v<-.02?'R':d.brake?'P':'D',183,59,34,d.brake?'#fdaf8f':aqua,680);
 label(speed,105,196,113,ink,550);label('km/h',106,234,25,sub,560);
 square(37,264,141,8,5,'#496369');square(37,264,Math.max(9,Math.min(62,speed)/62*141),8,4,aqua);
 label('鹤 岭 镇',109,332,31,aqua,620);label('XIANGMENG',110,368,18,sub,650)
}

// The handset and the bike's computer share the existing 640 x 400 dashboard.
// Left 384 pixels are the cycle display, right 188 the portrait map.
function cycleScreen13(f,s){
 const {x,y,face}=f,now=performance.now(),speed=Math.min(99,Math.round(Math.abs(ride10.v)*3.6));
 const nav=nav11,goal=nav.target,night=itsSun11().Z<.091;
 const key=['cycle',speed,Math.round(x),Math.round(y),Math.round(face*64),goal?.id,nav.cursor,Math.floor(minutes7),night,ride10.brake,movingMap13.stats.zoom,nav.arrived,nav.gaps?.length,$('slivers').checked].join('/');
 if(s.key===key||s.key.startsWith('cycle/')&&now-s.time<(rig11.third?250:80)&&last7!==Infinity)return;
 s.key=key;s.time=now;s.epoch++;
 const c=s.screen.getContext('2d',{alpha:false});
 c.fillStyle='#0d1a20';c.fillRect(0,0,640,400);
 const label=(text,x,y,size,color,weight=600)=>{
  c.fillStyle=color;c.font=weight+' '+size+'px "Bahnschrift","Microsoft YaHei UI",sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.fillText(text,x,y)
 };
 function panel(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const digits=[63,6,91,79,102,109,125,7,127,111];
 for(let j=0;j<2;j++){
  const mask=digits[j?speed%10:Math.floor(speed/10)];
  c.save();c.translate(125+j*130,181);c.transform(1,0,-.064,1,0,0);
  for(const [i,[a,b,angle]] of [[0,-89,0],[49,-44,1],[49,44,1],[0,89,0],[-49,44,1],[-49,-44,1],[0,0,0]].entries()){
   c.save();c.translate(a,b);c.rotate(angle*PI/2);
   c.fillStyle=(mask>>i)&1?'#daffff':'#1c343d';c.beginPath();
   const l=angle?41:47;
   for(const [u,v]of [[-l,0],[-l+11,-12],[l-11,-12],[l,0],[l-11,12],[-l+11,12]])c.lineTo(u,v);
   c.closePath();c.fill();c.restore()
  }
  c.restore()
 }
 label('KM/H',192,43,30,'#9adcd4');
 for(let i=0;i<5;i++)panel(71+i*50,328,41,26,5,ride10.brake?'#ff9863':i<Math.max(1,speed/5)?'#5aefb6':'#294945');
 const scale=1.45*1.38**movingMap13.stats.zoom,center=543;
 if(!s.cyclePlate||s.bScale!==scale||Math.hypot(x-s.bx,y-s.by)*scale>113||s.bSlivers!==$('slivers').checked){
  s.cyclePlate??=new OffscreenCanvas(768,768);
  chartBase11(s.cyclePlate.getContext('2d'),x,y,768,768,scale,false);
  s.bx=x;s.by=y;s.bScale=scale;s.bSlivers=$('slivers').checked
 }
 c.save();c.beginPath();c.rect(448,0,192,400);c.clip();
 c.translate(center,243);c.rotate(face);c.translate((y-s.by)*scale,(x-s.bx)*scale);
 c.drawImage(s.cyclePlate,-384,-384);
 if(goal&&nav.path.length>1&&!nav.arrived){
  c.lineCap='round';c.lineJoin='round';
  for(const gap of [false,true]){
   if(gap&&!nav.gaps.length)break;
   c.beginPath();c.setLineDash(gap?[5,14]:[]);let contiguous=false;
   for(let j=nav.cursor;j<nav.path.length-1;j++){
    if(nav.gaps.includes(j)!==gap){contiguous=false;continue}
    const [a,b]=nav.path[j+1];
    if(!contiguous){
     const [u,v]=j===nav.cursor?[x,y]:nav.path[j];
     c.moveTo((s.by-v)*scale,(s.bx-u)*scale)
    }
    c.lineTo((s.by-b)*scale,(s.bx-a)*scale);contiguous=true
   }
   c.strokeStyle='#0c2331';c.lineWidth=18;c.stroke();
   c.strokeStyle=gap?'#ffcb78':'#51defb';c.lineWidth=10;c.stroke()
  }
 }
 c.restore();
 panel(449,0,191,73,9,night?'#12473e':'#116957');
 label((goal?.title||nearestPlace11(x,y)[0]?.title||'鹤岭镇').slice(0,6),center,41,25,'#f3ffef');
 c.beginPath();c.moveTo(center,215);c.lineTo(center+22,263);c.lineTo(center,254);c.lineTo(center-22,263);c.closePath();
 c.fillStyle='#18e8d3';c.strokeStyle='#fff';c.lineWidth=5;c.fill();c.stroke();
 panel(451,336,187,64,9,'#11242c');
 const hr=Math.floor(minutes7/60)%24,min=Math.floor(minutes7)%60;
 label(goal?meters11(nav.distance):[hr,min].map(n=>String(n).padStart(2,'0')).join(':'),center,365,30,'#e1fff7')
}

// Hit-test the displayed 3D controls only on a short tap, using the last frame's
// rigid transform and camera including handlebar turns, lean, slopes and zoom.
function cycleControls13(){
 const eye=rig11.frame?.cockpit13;
 if(!eye||!walking||rig11.third||!ride10.bike||ride10.motor||drive11.active)return [];
 const [bar,phone,x,y,z,co,si,ce,se,lens]=eye,rect=canvas.getBoundingClientRect();
 const focal=Math.max(1.12*rect.height,lens*rect.width)*.5;
 const hits=[];
 function hit(id,m,a,b,c,w,h){
  if(!m?.length)return;
  const dx=m[0]+m[4]*a+m[8]*b+m[12]*c-x,dy=m[1]+m[5]*a+m[9]*b+m[13]*c-y,dz=m[2]+m[6]*a+m[10]*b+m[14]*c-z;
  const u=co*dx+si*dy,depth=u*ce-dz*se;
  if(depth<.09)return;
  const s=focal/depth;
  hits.push({id,x:rect.left+.5*rect.width+s*(dx*si-dy*co),y:rect.top+.5*rect.height-s*(u*se+dz*ce),w:Math.max(11,w*s),h:Math.max(11,h*s)})
 }
 hit('map',phone,0,0,.004,.045,.079);
 hit('bell',bar,.033,-.095,1.164,.038,.036);
 for(const side of [1,-1])hit(side>0?'+':'-',bar,-.010,.021+side*.016,1.169,.016,.015);
 return hits
}
function tapCycle13(x,y){
 let item=null,best=Infinity;
 for(const h of cycleControls13()){
  const dx=Math.abs(h.x-x),dy=Math.abs(h.y-y);
  if(dx<=h.w&&dy<=h.h&&dx+dy<best){best=dx+dy;item=h.id}
 }
 if(item==='map')openAtlas11();
 else if(item==='bell')bell11();
 else if(item){movingMap13.command(item);redraw(true)}
}

const paths11={
 down:'M6 9l6 6 6-6',right:'M5 12h14m-6-6 6 6-6 6',left:'M19 12H5m6-6-6 6 6 6',
 x:'M6 6l12 12M18 6 6 18',arrowUp:'M12 2l9 19-9-5-9 5z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5',
 moon:'M10 3A9.2 9.2 0 1 0 21 14 7.7 7.7 0 0 1 10 3Z',
 overcast:'M6 18a4.5 4.5 0 1 1 1.5-8.8A6.1 6.1 0 0 1 19 11a3.58 3.58 0 0 1-.6 7Z',
 fog:'M3 13a4 4 0 0 1 4.4-6 5.8 5.8 0 0 1 11 2 3.5 3.5 0 0 1 3 4M3 17h18m-16 4h13m-10-8h8',
 rain:'M5 14a4 4 0 1 1 1.2-8 6.3 6.3 0 0 1 12 1 3.6 3.6 0 0 1 .8 7M9 13l-2 5m7-5-3 8m6-4-1 3',
 drizzle:'M6.5 14h-.4a4 4 0 0 1 .35-8A6 6 0 0 1 18 7a3.5 3.5 0 0 1 0 7m-7 0-1 2m5 1-1 2m-6 0-1 2',
 storm:'M6 15a4 4 0 1 1 .34-8 6.15 6.15 0 0 1 11.7.5 3.8 3.8 0 0 1 .1 7.5M13 11l-4 6h5l-3 5',
 mute:'M2 9h4l5-5v16l-5-5H2zM16 9l6 6m-6 0 6-6',
 sound:'M2 9h4l5-5v16l-5-5H2zM15 8a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14',
 tune:'M3 6h5m4 0h9M3 12h10m4 0h4M3 18h3m4 0h11M12 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm5 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-7 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 expand:'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
 walk:'M16 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM8 22l3-6 1-5-3 1-2 3m4-1 5 3 1 5M5 10l5-3 3 1 2 4 4 1',
 moped:'M8.8 16.3a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0Zm13.4 0a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0ZM1 12l3-3h5l3 5h2.5L16 9l-1.7-4H12m3 1h3l1 2-3 1 3 7M5 9l-1-2h4',
 bike:'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 16l4-8 4 8H5l4-8h7l-3 8m6 0L15 4h-3M6 6h5',
 car:'M3 11l3-6h12l3 6v7H3ZM2 10l2 1h16l2-1M5 18v2m14-2v2M6 14h2m8 0h2',
 drone:'M9 5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm13 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM9 19a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0Zm13 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM5 5l14 14M19 5 5 19M10 10h4v4h-4z',
 person:'M15 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM7 15c0-6 10-6 10 0M4 13c-4.5 2.8-1 8 8 8s12.5-5.2 8-8M6 18l2 2-2 3',
 pin:'M12 22S4.5 14.8 4.5 9a7.5 7.5 0 0 1 15 0c0 5.8-7.5 13-7.5 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 camera:'M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 5.1 2.1Q12 12.4 12 14m0 3v.18',
 bell:'M3 17h18M5 17q1-3 1-7a6 6 0 0 1 12 0q0 4 1 7m-9 3q2 3 4 0M12 2v2',
 map:'M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2ZM8 3v15m8 3V6',
 locate:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 2v4m0 12v4M2 12h4m12 0h4M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',play:'M6 4l14 8-14 8z',
 house:'M2 11l10-9 10 9M5 9v12h14V9m-9 12v-7h4v7'
};
function icon11(element,name){
 if(element.dataset.current===name)return;
 element.dataset.current=name;
 element.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths11[name]+'"/></svg>';
}

// Ride along the bridge datum, solving orientation between the two bogies of
// each car. A 25 m chord, never elapsed time, determines coupler spacing.
function highpoint11(u,side=0){
 const a=DISTRICT11.rail.viaduct.piers;
 let lo=0,hi=a.length-1;
 while(hi>lo+1){let m=(lo+hi)>>1;if(a[m][0]>u)hi=m;else lo=m}
 const [t,x,y,z]=a[lo],[v,X,Y,Z]=a[hi],dx=X-x,dy=Y-y,d=v-t,w=(u-t)/d;
 return [x+w*dx-side*dy/d,y+w*dy+side*dx/d,z+w*(Z-z)]
}
// Project onto the twin track. The interaction is available beside the route,
// including approaches beyond the modelled junction. No timetable is asserted.
function railContext11(){
 const coach=coachContext11();if(coach)return coach;
 if(!walking||deck11.intro||!free7()||excursion11.on||rail8()||cx> -1170||cx< -3180)return null;
 if(!ride10.bike&&!drive11.active&&Math.hypot(cx+1305.93,cy+472.69)<20.5)
  return {label:'试听汽笛　H',action:bell11,key:'h'};
 if(cx> -1720)return null;
 const ps=DISTRICT11.rail?.viaduct?.piers;
 if(!ps||cy<ps[0][2]+35||cy>ps.at(-1)[2]-108)return null;
 let a=0,b=ps.length-1;
 while(b>a+1){let j=(a+b)>>1;if(ps[j][2]>cy)b=j;else a=j}
 const [t,x,y,z]=ps[a],[T,X,Y,Z]=ps[b],q=(cy-y)/(Y-y);
 if(Math.abs(x+(X-x)*q-cx)>141)return null;
 const u=t+(T-t)*q;
 const p=live7?trainPass11:null,off=p?(p.u-u)*p.forward:1e5;
 if(p&&off> -306&&off<292)
   return {label:(off< -15?'列车将至 · '+Math.ceil(-off/p.speed)+' 秒':'列车通过 · '+Math.round(p.speed*3.6)+' km/h'),key:'k'};
 return {label:'等下一班车　K',key:'k',action:()=>{
  if(!live7)$('live7').click();
  trainClock11=(u+226)/61.42-4.966;
  trainPass11=null;redraw(true)
 }}
}

// Local environmental synthesis. AudioContext only created from a gesture.
const audio11={ctx:null,on:false,volume:.38,step:0,wind:null,rain:null,ring:0,pass:[],last:0};
function busTone11(){
 if(!audio11.on)return;
 const t=audio11.ctx.currentTime;
 for(let [f,w]of [[969,.132],[1958,.031],[2441,.017]])objectSound11(f,f*.995,t,.51,w,.023)
}
function loopNoise11(ctx,buffer,filter,hz,q,rate,out){
 const src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),gain=ctx.createGain();
 src.buffer=buffer;src.loop=true;src.playbackRate.value=rate;
 flt.type=filter;flt.frequency.value=hz;flt.Q.value=q;gain.gain.value=0;
 src.connect(flt).connect(gain).connect(out);src.start(0,rate);return {flt,src,gain}
}
async function startSound11(on=!audio11.on){
 const a=audio11;
 if(on&&!a.ctx){
  const c=a.ctx=new AudioContext(),mix=a.out=c.createGain();
  mix.gain.value=0;const lim=c.createDynamicsCompressor();lim.threshold.value=-10;lim.ratio.value=6;mix.connect(lim).connect(c.destination);
  const sr=c.sampleRate,noise=a.noise=c.createBuffer(1,Math.ceil(sr*5.02),sr);
  let buf=noise.getChannelData(0);
  for(let j=0;j<buf.length;j++)buf[j]=(Math.random()*2-1)*.829;
  a.wind=loopNoise11(c,noise,'lowpass',420,.66,.89,mix);
  a.rain=loopNoise11(c,noise,'bandpass',3970,.77,1.17,mix);
  a.railPan=c.createStereoPanner();a.railPan.connect(mix);
  a.railBass=loopNoise11(c,noise,'lowpass',310,.81,.87,a.railPan);
  a.railWhoosh=loopNoise11(c,noise,'bandpass',1729,1.271,1.61,a.railPan);
  a.railPitch=loopNoise11(c,noise,'bandpass',656,12.73,.697,a.railPan);
  a.road=loopNoise11(c,noise,'bandpass',1107,1.72,.68,mix);
  for(let i=0;i<4;i++){
   const gain=c.createGain(),pan=c.createStereoPanner(),motor=c.createOscillator(),flt=c.createBiquadFilter();
   motor.type='sawtooth';motor.frequency.value=55;flt.type='lowpass';flt.frequency.value=320;gain.gain.value=0;
   motor.connect(flt).connect(gain).connect(pan).connect(mix);motor.start();
   a.pass.push({motor,flt,gain,pan})
  }
 }
 if(!a.ctx)return;
 if(on)await a.ctx.resume();
 a.on=on;a.last=a.ctx.currentTime;a.step=ride10.odometer;
 a.out.gain.setTargetAtTime(on?a.volume:0,a.last,.042);
 $('sound11').classList.toggle('on11',on);icon11($('sound11').querySelector('i'),on?'sound':'mute');
 $('volume11').value=a.volume*100;
}
function objectSound11(freq,to,at,duration,vol,sustain=0,timbre='sine'){
 const a=audio11,c=a.ctx,g=c.createGain(),osc=c.createOscillator();osc.type=timbre;
 osc.frequency.setValueAtTime(freq,at);osc.frequency.exponentialRampToValueAtTime(to,at+duration);
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(vol,at+.006);
 if(sustain)g.gain.setValueAtTime(vol,at+sustain);
 g.gain.exponentialRampToValueAtTime(.0001,at+duration);
 osc.connect(g).connect(a.out);osc.start(at);osc.stop(at+duration+.014)
}
function tap11(hz,d,vol,when=0){
 const a=audio11,c=a.ctx,g=c.createGain(),f=c.createBiquadFilter(),n=c.createBufferSource();
 f.type='lowpass';f.frequency.value=hz;f.Q.value=.77;n.buffer=a.noise;
 const t=c.currentTime+when;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.009);
 g.gain.exponentialRampToValueAtTime(.0001,t+d);
 n.connect(f).connect(g).connect(a.out);n.start(t,3*Math.random());n.stop(t+d+.006)
}
async function bell11(){
 if(ride10.bike&&!ride10.motor)ride10.bell13=performance.now();
 if(!audio11.on)await startSound11(true);
 const c=audio11.ctx,t=c.currentTime;
 if(t<audio11.ring)return;
 if(free7()&&!ride10.bike&&!drive11.active&&Math.hypot(cx+1305.93,cy+472.69)<20.5){
  // A manually triggered reconstruction of the display locomotive's whistle.
  tap11(3100,.714,.26);tap11(2264,1.01,.18,.781);
  for(const [hz,g]of [[247.1,.086],[371.73,.073],[501.5,.048],[749.6,.026],[992.3,.022]]){
    const amp=c.createGain(),o=c.createOscillator();
    o.frequency.setValueAtTime(.872*hz,t);o.frequency.exponentialRampToValueAtTime(hz,t+.144);
    o.frequency.linearRampToValueAtTime(.983*hz,t+.782);o.frequency.linearRampToValueAtTime(.776*hz,t+1.097);
    amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(g,t+.131);amp.gain.setValueAtTime(g*.916,t+.807);
    amp.gain.exponentialRampToValueAtTime(.0001,t+1.429);o.connect(amp).connect(audio11.out);o.start(t);o.stop(t+1.438);
  }
  audio11.ring=t+1.177;return
 }
 const horn=drive11.active;
 if(horn){
  for(let f of [389.1,477.2])objectSound11(f*.987,f,t,.36,.081,.219,'triangle')
 }else{
  for(let off of [0,.137])for(let [freq,d,v]of [[1427,.944,.091],[2746,.39,.041],[3410,.237,.024],[1460,.748,.042]])
    objectSound11(freq,freq*.998,t+off,d,v)
 }
 audio11.ring=t+.341;
}
function soundTick11(){
 const a=audio11;if(!a.ctx||!a.on)return;
 const c=a.ctx,t=c.currentTime;
 if(t-a.last<.04)return;a.last=t;
 const set=(p,x,r=.099)=>p.setTargetAtTime(x,t,r);
 const active=walking&&!document.hidden&&!document.querySelector('dialog[open]')&&!deck11.intro;
 set(a.out.gain,active?a.volume:0);
 if(!active)return;
 const v=ride10.v,car=drive11.active,wet=climate10.wet,rain=climate10.rain;
 const wind=climate10.wind*(.921+.117*Math.sin(t*.681));
 set(a.wind.gain.gain,.043+wind*.167+Math.min(.177,v*.011));
 set(a.wind.flt.frequency,264+wind*273+Math.min(v*30,320));
 set(a.rain.gain.gain,rain*(car&&!rig11.third?.19:.31));
 set(a.road.gain.gain,free7()&&(ride10.bike||car||coach11.aboard)?(.081+.11*wet)*Math.min(1,v*.157):0);
 set(a.road.flt.frequency,712+79*v+wet*433);
 if(free7()&&!ride10.bike&&!car&&!coach11.aboard&&ride10.odometer-a.step>.651&&rig11.air===0){
  tap11(517+Math.random()*181,.201,.66);tap11(1954+wet*1240,.183,.098+wet*.137,.046);a.step=ride10.odometer
 }
 const f=heading+rig11.orbit;
 // One acoustic source for each passing 200 m train. The nearest point
 // travels with the head until alongside, then with the tail.
 const p=live7&&cx< -737&&cx> -4562?trainPass11:null;
 let pressure=0;
 if(p&&p.dist<763){
  const [x,y,z]=p.head,[u,w,h]=highpoint11(p.u-p.forward*176,-2.491*p.forward);
  const q=clamp(((u-x)*(cx-x)+(w-y)*(cy-y)+(h-z)*(cz-z))/30976,0,1);
  const dx=x+(u-x)*q-cx,dy=y+(w-y)*q-cy,dz=z+(h-z)*q-cz,d=Math.hypot(dx,dy,dz)+1;
  const dop=343/(343+clamp(p.speed*((x-u)*dx+(y-w)*dy+(z-h)*dz)/(176*d),-64,64));
  const pulse=1+.103*Math.cos(2*PI*p.speed*trainClock11/25.048);
  pressure=Math.min(1,32/(d+9))*pulse*(car&&!rig11.third?.37:1)*clamp((764-p.dist)*.011,0,1);
  set(a.railPan.pan,clamp((dx*Math.sin(f)-dy*Math.cos(f))/(d+3),-1,1),.059);
  set(a.railBass.flt.frequency,210*dop,.044);set(a.railPitch.flt.frequency,731*dop,.047);
  set(a.railWhoosh.flt.frequency,(1464+838/(1+d*.033))*dop,.058)
 }
 set(a.railBass.gain.gain,pressure*1.26,.113);
 set(a.railPitch.gain.gain,pressure*.153,.069);
 set(a.railWhoosh.gain.gain,pressure*.43,.112);
 let cars=live7&&!rail8()?traffic7.map(o=>[o,Math.hypot(o.x-cx,o.y-cy,cz-(o.z||0))]).filter(p=>p[1]<64).sort((a,b)=>a[1]-b[1]):[];
 for(let [i,p]of a.pass.entries()){
  const scooter=ride10.motor,near=i===0&&(car||scooter||coach11.aboard),[o,d]=near?[coach11.aboard?coach11.unit:scooter?ride10:drive11,0]:(i===0?[]:cars[i-1]||[]);
  if(!o){set(p.gain.gain,0);continue}
  const speed=Math.abs(o.v||0);
  set(p.motor.frequency,o.bus?32+speed*3.73:near?scooter?61+speed*5.74:40+speed*4.67:41+i*3+speed*3);
  set(p.flt.frequency,near?scooter?243+speed*26:175+speed*17:clamp(412-5*d,115,451));
  set(p.gain.gain,near?.108+speed*.003:.149/(1+.286*d));
  set(p.pan.pan,near?0:clamp(((o.x-cx)*Math.sin(f)-(o.y-cy)*Math.cos(f))/(1+d),-1,1))
 }
}
document.addEventListener('visibilitychange',()=>{if(audio11.on&&document.hidden)audio11.out.gain.setTargetAtTime(0,audio11.ctx.currentTime,.031)});

// Browser search, picked building and route destinations share the same coordinate system.
function nearestPlace11(x=cx,y=cy){
 let result=null,d=1e7;
 for(let t of targets11){let m=Math.hypot(t.x-x,t.y-y);if(m<d){result=t;d=m}}
 return [result,d]
}
function choice11(r){
 const pt=safe7(r[4],r[5]);
 if(!pt)return null;
 return {title:r[1]||r[2]||'未标注房屋',id:'mark',type:r[0],house:r[0],x:pt[0],y:pt[1]}
}
function focus11(t,recenter=true){
 if(!t)return;
 const a=atlas11;
 a.focus=t;a.custom=t.id==='mark'?t:null;
 $('aim11').textContent=t.title;
 const far=Math.hypot(t.x-cx,t.y-cy);
 $('meter11').textContent=t.flight?t.type:rail8()?'切换至全镇坐标':(t.house?t.house+' · ':'')+meters11(far)+' · 直线';
 $('routeGo11').hidden=!!t.flight||!!rail8();
 $('goto11').textContent=t.flight?'起飞':'前往';
 $('audit11').textContent=t.flight?'原片对照':'核对建筑 ↗';
 for(let el of $('sites11').children)el.classList.toggle('selected11',el.dataset.key===(t.house||t.id));
 if(recenter&&!rail8()&&t.local!==true){
  const d=Math.hypot(t.x-cx,t.y-cy);
  if(!t.house&&d>63&&d<1800){
   let map=$('fullMap11'),factor=.66*Math.min(map.clientWidth/(1+Math.abs(t.y-cy)),map.clientHeight/(1+Math.abs(t.x-cx)));
   centerChart11((cx+t.x)*.5,(cy+t.y)*.5,Math.min(1.75,factor))
  }else centerChart11(t.x,t.y,t.house?2.26:1.68)
 }else paintChart11($('fullMap11'),true)
}
function entries11(){
 const a=atlas11,flights=a.mode==='flights',query=$('query11').value.trim().toUpperCase();
 const list=$('sites11');list.replaceChildren();
 $('streetList11').classList.toggle('selected11',!flights);$('flightList11').classList.toggle('selected11',flights);
 $('query11').placeholder=flights?'搜索镜头或视频编号':'搜索地名、楼号或建筑编号';
 function add(t,lookup){
  const b=document.createElement('button'),icon=document.createElement('i'),name=document.createElement('span'),label=document.createElement('b'),sub=document.createElement('small'),d=document.createElement('em');
  b.dataset.key=t.house||t.id;
  if(!t.house&&footprints11[t.id])b.classList.add('stamped11');
  icon11(icon,t.flight?'drone':t.house?'house':'pin');
  label.textContent=t.title;sub.textContent=t.type;
  d.textContent=t.flight?t.local?'老站':'航拍':rail8()?'':meters11(Math.hypot(t.x-cx,t.y-cy));
  if(b.classList.contains('stamped11'))d.textContent='✓ '+d.textContent;
  b.classList.toggle('selected11',b.dataset.key===(a.focus?.house||a.focus?.id));
  b.onclick=()=>{let f=lookup?lookup():t;if(f)focus11(f);else{$('meter11').textContent='附近没有找到落脚点'}};
  b.ondblclick=()=>{if(a.focus?.id===t.id&&a.focus?.house===t.house)$('goto11').click()};
  name.append(label,sub);b.append(icon,name,d);list.append(b);
 }
 if(flights){
  for(let [id,title,src,sec,area,[x,y]]of AIR8)if((id+title+area+src+(area==='rail'?'老站':'')).toUpperCase().includes(query))
   add({id,title,flight:true,local:area==='rail',x,y,type:src+' · 第 '+sec+' 秒'})
 }else{
  for(let t of targets11)if((t.title+t.type+t.id).toUpperCase().includes(query))add(t);
  if(query){
   let taken=0;
   for(let r of B){
    if(!r.slice(0,4).join(' ').toUpperCase().includes(query))continue;
    add({title:r[1]||r[2],house:r[0],type:r[0],id:'mark',x:r[4],y:r[5]},()=>choice11(r));
    if(++taken>=40)break
   }
  }
 }
 if(!list.childElementCount){const p=document.createElement('p');p.textContent='没有找到对应地点。试试地名中的两个字。';list.append(p)}
 else if(query||flights&&!a.focus?.flight||!flights&&a.focus?.flight)list.firstChild.click()
}
function openAtlas11(){
 popup11('');idleRide11();document.exitPointerLock?.();stopFly8();
 if($('atlas11').open)return;
 const a=atlas11;
 $('query11').value='';a.mode=rail8()?'flights':'spots';
 const base=nav11.target||nearestPlace11()[0];
 a.focus=base;a.custom=base?.id==='mark'?base:null;
 $('atlas11').showModal();$('exitMap11').focus({preventScroll:true});
 centerChart11(cx,cy,rail8()?2.81:Math.min($('fullMap11').clientWidth/790,.817));
 focus11(base,false);entries11();
 if(rail8()){
  const choice=[...$('sites11').children].find(b=>b.dataset.key===spot6);
  choice?.click();choice?.scrollIntoView({block:'nearest'})
 }
}
function jump11(t){
 clearTimeout(deck11.timer);$('toast11').classList.remove('show11');
 const mode=deck11.intro?'walk':motionMode11();
 leaveTitle11();$('atlas11').close();stopFly8();idleRide11();selectRoute11(null);
 if(t.flight){fly8From(t.id,true);return}
 if(t.id==='mark'){
  if(rail8())open6('row10',false);
  if(!placeFree11(t.x,t.y)){toast11('附近没有可站立的位置');return}
  history.replaceState(null,'','#land-'+[cx.toFixed(2),cy.toFixed(2),heading.toFixed(4)].join(','))
 }else open6(t.id);
 if(mode==='cycle'||mode==='moped')start10(true,mode==='moped');
 else if(mode==='drone')mode11('drone');
 else if(mode==='car'&&['row10','bazaar11'].includes(t.id))mode11('car');
 else start10(false);
 hud11(true);hint11()
}
function openSurvey11(t){
 leaveTitle11();popup11('');$('atlas11').close();stopFly8();idleRide11();selectRoute11(null);document.exitPointerLock?.();
 if(t?.house&&ids.has(t.house)){list=B;$('filter').selectedIndex=0;select(ids.get(t.house));return}
 if(t&&loc6[t.id]&&byKey.has(loc6[t.id])){visit(byKey.get(loc6[t.id]));return}
 backToMap7()
}
function setupTravel11(){
 bindChart11();
 for(let k of ['mini-open','insignia11','choose11'])$(k).onclick=openAtlas11;
 $('exitMap11').onclick=()=>$('atlas11').close();
 $('locate11').onclick=()=>centerChart11(cx,cy,Math.max(atlas11.factor,.942));
 $('larger11').onclick=()=>chartZoom11(1.61);
 $('smaller11').onclick=()=>chartZoom11(.621);
 $('query11').oninput=entries11;
 $('query11').onkeydown=e=>{if(e.key==='Enter')$('sites11').querySelector('button')?.click()};
 for(let [id,mode]of [['streetList11','spots'],['flightList11','flights']])$(id).onclick=()=>{
   atlas11.mode=mode;$('query11').value='';entries11()
 };
 $('routeGo11').onclick=()=>{
  const t=atlas11.focus;if(!t||t.flight||rail8())return;
  if(deck11.intro||!free7()){const title=deck11.intro;leaveTitle11();if(title){open6('row10');start10(true)}else mode11('walk')}
  $('atlas11').close();selectRoute11(t);hud11(true);
  if(nav11.gaps.length)toast11('虚线为缺少路网或通行依据的区段')
 };
 $('stopRoute11').onclick=()=>{selectRoute11(null);hud11(true)};
 $('goto11').onclick=()=>{if(atlas11.focus)jump11(atlas11.focus)};
 $('playAll11').onclick=()=>{
  $('atlas11').close();leaveTitle11();selectRoute11(null);idleRide11();
  fly8From(AIR8[0][0]);hint11(AIR8.length+' 组航拍连飞　·　拖动画面接管镜头')
 };
 $('audit11').onclick=()=>{
  let t=atlas11.focus;
  if(t?.flight){openStory11(t.id);return}
  openSurvey11(t)
 };
 $('goMap11').onclick=()=>openSurvey11();
 $('return11').onclick=()=>{start7();if(!free7())open6('row10');hud11(true)};
 new ResizeObserver(()=>{if($('atlas11').open)paintChart11($('fullMap11'),true)}).observe($('fullMap11'));
 for(let el of [$('instructions11'),$('atlas11')])el.addEventListener('click',e=>{if(e.target===el){let r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}});
}
function routeHud11(){
 const s=nav11;
 $('route11').hidden=!s.target||!!rail8();
 if(!s.target||rail8())return;
 routeTick11();
 $('routeText11').textContent=s.target.title+'　'+(s.arrived?'已到达':meters11(s.distance));
 const theta=angle11(heading+rig11.orbit-Math.atan2(s.next[1]-cy,s.next[0]-cx));
 $('routeArrow11').style.transform='rotate('+theta+'rad)';
 const dir=Math.abs(theta)<.327?'直行':Math.abs(theta)>2.35?'向后方':theta<0?'向左':'向右';
 $('routeTurn11').textContent=s.arrived?'目的地附近':(s.gaps.includes(s.cursor)?'路况待核 · ':'')+dir+'　'+meters11(Math.hypot(s.next[0]-cx,s.next[1]-cy))
}

// The player can take the controls at any point. Each stop and steering angle is
// evaluated along the same offset polylines as the ambient traffic, in metres.
const excursion11={on:false,j:0,status:'',done:0,travel:0,limit:0,stuck:0,mode:'',wait:0};
function endTrip11(notice='',stop=true){
 let a=excursion11;
 if(!a.on)return;
 a.on=false;ride10.blocked=false;
 if(stop){drive11.v=ride10.v=0;ride10.steer=drive11.turn=0;rig11.lean=0;drive11.brake=true}
 $('cruise11').classList.remove('on11');$('cruise11').setAttribute('aria-pressed','false');
 if(notice)toast11(notice);
 redraw(true)
}
function startLane11(x,y,face,car=true,tour=false){
 const ranking=roadLanes11.map((path,id)=>{
  const [m,d]=nearestLane11(path,x,y),p=laneSample11(path,m),along=Math.cos(face-p[2]);
  return {path,id,m,d,score:d+(tour&&path.closed?-10:0)+(tour&&path.closed?0:(1-along)*2.906)}
 }).filter(t=>t.d<(tour?22:18)).sort((a,b)=>a.score-b.score);
 // Allow a little longitudinal clearance if the nominal lane position is occupied.
 for(const {path,id,m}of ranking){
  for(let step of [0,-2.2,-4.8,2.2,4.8,-6.5,7.7,-9.525,10.8]){
   let pos=m+step;
   if(!path.closed&&(pos<3||pos>path.length-8.4))continue;
   let [u,v,h]=laneSample11(path,pos);
   if(car?autoHit11(u,v,h):blocked7(u,v,.439)||hitsCar11(u,v,.785))continue;
   if(live7&&traffic7.some(o=>Math.hypot(o.x-u,o.y-v)<5.1&&Math.abs(angle11(o.angle-h))<1.61))continue;
   return {id,path,pos,x:u,y:v,face:h}
  }
 }
 return null
}
function tripHud11(){
 const button=$('cruise11'),a=excursion11;
 button.hidden=!free7();if(button.hidden)return;
 const icon=a.on?'Ⅱ':'▷';
 let label=drive11.active?'驾车巡游':ride10.motor?'踏板车巡游':ride10.bike?'自动骑行':'沿线步行';
 if(a.on){
  let text=a.status||'巡游中';
  label=text+' · '+meters11(Math.max(0,a.limit-a.travel))
 }
 const name=icon+'  '+label;
 if(button.textContent!==name)button.textContent=name;
 button.title=a.on?'停止巡游　J':'自动漫游　J';
 button.setAttribute('aria-pressed',String(a.on));
 button.classList.toggle('on11',a.on)
}
function toggleTrip11(){
 if(coach11.aboard)return coachAction11();
 const a=excursion11;
 if(a.on){endTrip11('已交还控制');tripHud11();return}
 if(!free7())return;
 let mode=motionMode11();
 idleRide11();
 if(mode==='walk'){
  if(!nav11.target||nav11.arrived){
   const nearby=targets11.filter(t=>Math.hypot(t.x-cx,t.y-cy)>21).sort((m,n)=>Math.hypot(m.x-cx,m.y-cy)-Math.hypot(n.x-cx,n.y-cy));
   selectRoute11(nearby[0])
  }else selectRoute11(nav11.target);
  if(!nav11.path.length||nav11.gaps.length){toast11('前方有未核实路段，请从地图选择可达地点');return}
  Object.assign(a,{j:1,limit:nav11.distance,status:'步行中',to:nav11.target.id});
 }else{
  const lane=startLane11(cx,cy,heading,drive11.active,true);
  if(!lane){
   toast11('请在主街或医院支路开始巡游。地图中可选「鹤岭大厦」。');return
  }
  const {id,path,pos,x,y,face}=lane;
  cx=x;cy=y;heading=drive11.angle=face;rig11.facing=heading;
  drive11.x=x;drive11.y=y;
  cz=surface7(cx,cy)[0]+(mode==='car'?1.233:mode==='moped'?1.502:1.43);
  const end=path.closed?path.length:path.length-pos-3;
  Object.assign(a,{j:id,path,m:pos,limit:end,status:path.closed?'环线':'主街'});
  selectRoute11(null)
 }
 Object.assign(a,{on:true,mode,stuck:0,travel:0,wait:0,done:0});
 hint11(mode==='walk'?'沿导航步行　·　W A S D 接管':'遵循信号灯和前车　·　拖动环视　·　W A S D 接管');
 tripHud11();redraw(true)
}
function autoWalk11(dt){
 const a=excursion11,r=nav11;
 if(!r.target||r.target.id!==a.to||a.j>=r.path.length){endTrip11('已到达');return}
 let [x,y]=r.path[a.j],l=Math.hypot(x-cx,y-cy);
 if(l<.069){a.j++;return}
 const f=Math.atan2(y-cy,x-cx);
 const facing=angle11(f-heading);
 if(rig11.freeTurn<=0)heading+=facing*(1-Math.exp(-dt*4.6));
 const pace=Math.min(2.081*dt,l),oldX=cx,oldY=cy;
 const forward=cx+2.003*Math.cos(f),left=cy+2.003*Math.sin(f);
 const nearZebra=Math.abs(cx-cross7)<1.83&&Math.abs(cy-center7(cx))>=3.86&&
  Math.abs(left-center7(forward))<3.69;
 const yield11=live7&&(nearZebra&&(signal7()!==3||sec7%32>25.)||
   hitsCar11(forward,left,.467)&&!hitsCar11(cx,cy,.483)&&
   traffic7.some(o=>o.v>.42&&Math.hypot(o.x-forward,o.y-left)<4.61));
 if(!yield11)roam7(pace*Math.cos(f),pace*Math.sin(f));
 const d=Math.hypot(cx-oldX,cy-oldY);
 a.stuck=d<.002?a.stuck+dt:0;a.travel+=d;ride10.phase+=d*4.4;
 ride10.odometer+=d;ride10.v=d/dt;rig11.bearing=f;
 rig11.step=mix11(rig11.step,Math.min(1,d/dt),13,dt);
 a.status=a.stuck>.42?'等待通行':'步行中';
 if(a.stuck>39){endTrip11('前方暂时受阻，已停下');return}
 if(a.j===r.path.length-1&&l<.4){r.arrived=true;r.distance=0;endTrip11('抵达 '+r.target.title)}
 redraw(true)
}
function autoRide11(dt){
 let a=excursion11,r=ride10,d=drive11;
 if(motionMode11()!==a.mode){endTrip11();return}
 if(a.mode==='walk'){autoWalk11(dt);return}
 const car=d.active,wet=climate10.wet;
 let [x,y,bearing,bend]=laneSample11(a.path,a.m);
 const c={x,y,angle:bearing,curve:bend,dir:Math.cos(bearing)>0?1:-1,m:a.m,route11:a.j,v:r.v,player:true};
 let distance=a.limit-a.travel;
 let wait=live7?trafficStop11(c,signal7()):Infinity;
 const ahead=Math.max(Math.abs(bend),Math.abs(laneSample11(a.path,a.m+3.3)[3]));
 const limit=Math.min((car?8.85:5.435)*(1-.22*wet),Math.sqrt((car?2.09:1.834)/Math.max(ahead,.0006)),Math.sqrt(Math.max(0,(car?4.73:3.55)*Math.min(distance,wait))));
 let speed=r.v+clamp(limit-r.v,-4.73*dt,(car?1.96:1.482)*dt);
 let dd=Math.min(speed*dt,Math.max(.0,wait),distance);
 let subdivisions=Math.max(1,Math.ceil(dd/.142)),step=dd/subdivisions;
 const travel=a.travel;
 for(let i=0;i<subdivisions&&dd>1e-6;i++){
  const [X,Y,A,C]=laneSample11(a.path,a.m+step);
  if((car?autoHit11(X,Y,A):blocked7(X,Y,.36)||hitsCar11(X,Y,.431))||Math.abs(surface7(X,Y)[0]-surface7(cx,cy)[0])>.226)break;
  a.m+=step;if(a.m>=a.path.length)a.m-=a.path.length;
  cx=X;cy=Y;heading=A;bend=C;a.travel+=step
 }
 dd=a.travel-travel;
 r.v=dd/dt;r.odometer+=dd;r.phase+=dd*2.26;rig11.spin+=dd*1.188;
 r.steer=clamp(-Math.atan(bend*1.614)*2.03,-1,1);
 rig11.lean=mix11(rig11.lean,r.steer*clamp(r.v/6,0,1),6.315,dt);
 a.stuck=dd<.0001?a.stuck+dt:0;
 d.turn=Math.atan(bend*2.686);d.v=car?r.v:0;d.brake=wait<1.15||limit+.144<r.v;
 d.x=cx;d.y=cy;d.angle=heading;
 if(car)d.dist+=dd;
 cz=surface7(cx,cy)[0]+(car?1.233:r.motor?1.502:1.43);
 const cross=Math.abs(cx-cross7);
 a.status=a.stuck>.47?(cross<19&&signal7()!==0?'等待绿灯':'前方让行'):Math.abs(bend)>.044?'转弯':a.path.closed?'环线':'主街';
 if(a.limit-a.travel<.054){endTrip11(a.path.closed?'完成环线巡游':'已到达本段终点');a.done=1}
 else if(a.stuck>46){endTrip11('前方暂时无法通行。可手动绕行。')}
 redraw(true)
}
$('cruise11').addEventListener('click',()=>{toggleTrip11();$('cruise11').blur()});

// The local exposure and source image remain separate. Nothing from the gallery is
// drawn behind geometry, used as sky, or submitted to a server.
const bookKey11='xiangmeng.field-notes.1',footprints11=Object.create(null);
try{
 const stored=JSON.parse(localStorage.getItem(bookKey11)||'{}');
 for(let [k,v]of Object.entries(stored))if(v&&typeof v.thumb==='string'&&v.thumb.startsWith('data:image/jpeg;'))footprints11[k]=v
}catch{}
const fieldNotes11={
 officeH11:["iron-159_94","iron-154_42","iron-152_84","iron-162_21","iron-195","三段实拍共同校对弧形会议室、竖向题字、立柱、雨棚、石狮和圆窗。楼前为合力焦化片区 4 号地块，绝对位置和楼后未实测。此处与矿办大楼分开记录。仅供游戏内参观，现实为风险管控区。"],
 porchH11:["iron-162_21","iron-163_44","iron-159_94","iron-195","门厅的玻璃隔断、座椅、旧物、顶板脱落和水磨石地面取自 162 至 164 秒。室外连廊可通行，未拍到的房间不开放。"],
 belt11:["iron-312","iron-317","iron-306","iron-318","矿区片中两端塔楼、通风孔和交叉斜廊的相对位置由多帧估算。沿长料棚轴线推定厂址，地图绝对位置待核。游戏内可自由探索，现实为风险管控区，请勿进入。"],
 yellow11:["iron-266_65","iron-282","iron-222","iron-288_55","从黄黑桥栏看向旧门房，右侧为合力焦化片区 2 号地块标识。桥长、坡度和管线按实拍透视推演。"],
 hopper11:["iron-318","iron-317","iron-305","iron-312","沿梁底仰看转运楼。砖仓下沿可以辨认出多组锥斗和折返钢梯。远端结构、锈迹与梯级按同类工业构件推定。"],
 truss11:["iron-354","iron-347","iron-339","iron-312","沿公开建筑轮廓的长轴，从开敞的卸料区走进钢桁架下。桁架与侧柱按矿区片复原，剩余顶棚长度与缺口为推定。"],
 fieldstall11:["221006-47_16","221006-48_38","221006-14_26","从粉红色车篷旁看向长墙。两顶折叠棚、灯杆和水果筐的位置参考同一段近景与航拍。摊主、果品和棚下陈设为推演。"],
 awning11:["221006-14_26","221006-13_18","221006-47_16","从篮球场南端绕过瓦房，顺棚下的柱网往里走。六段屋面和红色补篷取自航拍，内部通行路线与摊位按可见间距构建。"],
 basket11:["221006-14_26","221006-13_18","220957-64_05","两段航拍能看清两个篮架及两块红边绿地。球场长宽由透视推算，标线按场地净宽调整。按 K 开始五次投篮，左右键或拖动瞄准，再按住 K 蓄力，绿区松手。"],
 blue11:["221006-6_4","221006-7_23","220957-64_05","221006-14_26","221006-13_18","蓝瓦檐口、粉砖柱列、黑色铁栏、楼梯间与白墙值班房清晰可见。屋檐位置由两组航拍拟合，两段沿街楼高度按可见层数修正。门牌、商户和屋后未能逐一核实。"],
 alley81:["rain-48","rain-49","rain-39","rain-58","39 至 58 秒的厨房笼窗、黄色表箱、电杆与两层附房共用一组透视参数。楼外墙之间约 2.8 米，留有明沟和抬高的栏杆道。尺寸由影像估算。"],
 bend81:["rain-75","rain-68","rain-72","rain-79","rain-82","从蓝栏处转向背巷。瓦顶、墙脚和电线可见，附近棚屋被树挡住的部分按屋檐走势推演。"],
 court82:["rain-94","rain-87","rain-91","rain-97","白色梯窗、黄蓝挂箱、院落门和老树可辨。82 栋点位在这排住宅旁，单元数和远端立面属推演。"],
 shed82:["rain-106","rain-101","rain-109","rain-111","第二个门洞贴红联，左边有水泥台和两棵向路心伸展的乔木。右侧小屋按屋脊、旧铁皮和地块拆分。春联文字、颜色与门洞位置属于推演。"],
 gate81:["rain-30","rain-28_64","rain-21_17","rain-33_15","柱上的“红旗村 81 栋”可辨。前门、楼梯通窗、旧衣回收箱、围墙和两棵树据四帧共同定位。主楼与过道根据分栋轮廓和透视估算。"],
 hall81:["rain-28_64","rain-30","rain-33_15","白砖楼下的过道连通两侧庭院。开口宽约 3.6 米。配电箱、车棚和窗下停放的车辆参照画面配置，楼后布置与滚动字幕为推演。"],
 railgate11:["220959-26","220959-25","220959-28","由门额辨认公司名称。两侧的门卫房、道口和门吊按不同视频的朝向推定，门址未现场核实。"],
 lifting11:["220957-47","221006-56","220959-26","用机库、轨道方向和吊机横梁校对相对位置。拆分了原图中被当成一幢建筑的吊运区，保留测绘层原轮廓。"],
 eastStore11:["221006-56","221006-54","220957-47","站房背后的双层白墙仓库和路边红门在几段影像中相互遮挡，建筑的宽度与纵深按相对尺度推定。"],
 viaduct11:["221006-54","221006-56","220957-32","老站南端可望见远处横跨山谷的桥梁。取 OSM 高铁双线与矿区专用线交会处，用画面中八座桥墩估算高度及间距。步道、车型及会车时刻为游戏设计。"],
 level11:["221006-54","220957-38","从老站南侧的公路转入 OSM 103258182 可到达专用线道口。原片只拍到远处，路肩、红白标志和桥下便道均为通行推演。"],
 oldBank11:["221006-8","221006-10","220957-64","航拍能看到屋顶字、低层店面和背后住宅塔。沿原 6BBF 楼群轮廓推演裙房向西的一段，沿街门店的具体名称、进深和停车格仍待核。"],
 courtyard11:["221006-8","221006-10","同一街区的 EAB、CMAB 都有 L 形建筑。街巷版把 OSM 的合并轮廓分成前厅、侧翼、后房和沿街店铺。位置与屋顶罐体依据视频反推，楼名待考。"],
 eastShop11:["221006-10","221006-8","街道边缘可见一排商铺，红雨棚和蓝绿色招牌较清楚。文字不清的店铺按同类业态布置，不能用于确认店名。"],
 twins11:["220957-64","221006-8","221006-10","原 9984 街区在航拍可见两座主要塔楼。塔楼分段、2856 的上部、钢棚与低层商业均按画面推演，实测高度和门牌还需复核。"],
 blueLane11:["221006-10","221006-8","沿红楼后侧走能看到双圆罐、蓝钢棚和窄巷。院内侧翼、棚高、构架和街边布线均按视频推测。"],
 officeView11:['221006-44','221006-41','220957-61','CMAB 将七层配套办公楼独立标出，约 26.6 米。同一位置的原图有一部分与后方生产楼相连，此处采用分开的轮廓。老矿办的位置仍待核。'],
 worksView11:['220957-61','220957-59','221006-44','转角通窗、蓝顶和浅色厂房来自两段不同方向的航拍。白楼的长宽、入口位置及层高为画面估计。'],
 millApron11:["220957-61","220957-59","221006-26","厂房的宽窄与朝向按山脊航拍、已下载卫星图和原厂房轮廓推算。新增蓝顶、门卫与管线未做现场测量。"],
 station11:["221002-8","221002-3","221006-54","蓝色窗框、铁栅、悬挑顶棚和绿色标语来自第 3、8 秒。以股道和副跨校对位置，站内布局与标高为推定。"],
 steel11:["221002-13","221002-10","220957-32","按上部钢气窗、下层铁栅及突出砖墩细化检修跨，轨旁通道的宽度依相对尺度推定。"],
 steam11:["220957-38","220957-32","221006-56","红棚前的黑色蒸汽机车和后挂煤水车。影像看不清车号，轮径、连杆、管线与汽包按轮廓及同类构造复原。"],
 fold11:["220957-43","220957-38","221006-54","影像联合校对了主库、白顶副跨和独立修理房。红色折门、钢窗与沿墙管线保留立体结构，尺寸为估算。"],
 cargo11:["220957-50","220957-38","221006-52","高边敞车、车钩与转向架依航拍和车体比例推演。编组、装载状态与停靠位置未逐辆核实。"],
 repair11:["221006-56","220957-32","220957-38","西院有独立砖木修理房、红色长棚和小型库房。坡脚道路与院墙间距为推定。"],
 plantLane11:["220957-59","220957-61","221006-26","原片能见到广场后方蓝色屋面。新增厂房进深、门岗和路边细节为区域布局推演。"],
 row10:['221006-2','220954-8','220954-55','从鹤岭大厦北看，马路两边的店铺、路边停靠的车辆和临时摊点构成了主街。摊位间距和交通时序按游戏尺度设置。'],
 hall11:['221006-2','221006-1','220954-22','楼顶红字、门面分区与北端转角按航拍重做。门口细部和难以辨认的广告小字为示意。'],
 corner11:['221006-2','220954-54','航拍可辨药房、鞋园及门头的相对位置。地坪按街道坡度分段，店内陈设、楼顶和服饰店部分字样为推测。'],
 bazaar11:['220954-8','220954-13','220954-16','参考竖向路牌、沿街棚架和人行道宽度。店铺内部与布棚下的货物为同类陈设。'],
 booth11:['220954-8','220954-13','220954-24','对照视频里路缘的遮阳伞、棚顶和沿街门头。摊位、商贩及货物为现场陈设推演。'],
 clinic10:['photo_hospital_2','photo_hospital_0','220959-5','正面照片可见门诊二字、屋顶红字、七开间门面和两侧宣传板。院内停车和门前地坪依现有地形推演。'],
 entry11:['photo_hospital_2','photo_hospital_1','220959-5','保留砖红屋瓦、浅色墙面、檐下暗门厅和左右两条宣传板。门上标识、台阶和灯具为推演。'],
 clinic11:['220959-5','photo_hospital_2','视频中的蓝色导向牌和花池可辨。路牌放在通向医院的路口，具体位置仍需核实。'],
 arcade10:['220951-31','photo_primary_2','photo_primary_1','外廊以白色柱列、错挑的粉栏板和金属扶手为主。球场、看台和教学楼依现有校区范围推演，楼栋对应有待核实。'],
 rose11:['220951-31','photo_primary_1','实拍中的走廊有四层，粉色栏板交错，首层有台地、坐凳和小树。朝向、标高和两段台阶为推定。'],
 steps11:['220951-39','220951-35','220951-31','参照白瓷墙、蓝门和蓝色扶手制作外阶。对联文字、台阶级数和所处楼栋为推演。'],
 brickYard11:['220951-46','220951-50','220957-12','红砖墙、窗洞和旧门套参考视频中的老房。此处采用原有建筑轮廓，房屋身份未经确认。'],
 foot:['220926-7','220926-14','220926-5','photo_high_0','可见外廊、两座楼梯塔、山墙透孔和圆池。雕塑外形、池径与教学楼对应位置为推算。'],
 stadium11:['221006-19','220926-10','photo_high_2','跑道、田径场方向和主席台参照校区航拍。球门、灯具和围栏的具体位置未经测量。'],
 flats10:['220957-30','221006-11','220957-20','将同一矿区实拍中的封窗、外机、晒衣架、落水管与水刷石墙面应用到原有住宅轮廓。视频不足以逐栋确认门牌。'],
 commune10:['220957-24','221006-14','220957-20','保留果沙塘片区房屋轮廓。屋面、水泥院道和小花池参考同类型矿区住宅，院内小品的摆放为推演。'],
 lane10:['220957-22','221006-16','220957-25','跃进片区的楼间距跟随现有地图，外立面和院巷借鉴家属区航拍中的同类建筑。'],
 white10:['220957-30','221006-11','白冲片区的窗格和阳台参照矿区住宅类型。树池、车位与坐凳按通行净宽布置。'],
 homeAlley11:['220957-20','220957-12','可沿后巷观察晾晒杆、防盗网和红木窗。窗框颜色与房屋用途为类型推定。'],
 northCourt11:['221006-11','220957-22','对应原图红旗片区的楼间通道。近处的住宅门扇、楼牌、空调支架与围栏都能单独编辑。'],
 bus11:['220959-23','220959-22','220959-24','站旁按 K 乘车，C 切换前排、侧窗或车外，途中按 K 预约下一站下车。只模拟锰矿、鹤岭大厦和运输部三个站点。大厦站位、车体和涂装为推定。公交站公开点位和实拍站牌对照。2 路终点、票价和首末班时间对应视频拍摄时的牌面。站牌朝向、立杆间距为估计，模糊的途经站以点线代替。'],
 gStone11:['220959-18','220959-16','220959-12','photo_square_0','可见粉红花岗岩碑体、金色题字、错缝小砖和深色踏板车。纪念碑在广场范围内的位置、朝向、车体尺寸与树种为推演。场景选项里可切换到文化宫年代。'],
 porch11:['photo_square_0','220959-18','六级踏步按原有文化宫复原模型取高，楼址及花坛在此处的关系是推定。按 M 可回到现在的广场。'],
 palace11:['photo_square_0','沿用既有文化宫历史复原。参考为广场资料，文化宫位置和花坛尺寸仍属推测。'],
 south10:['220954-55','220954-54','220954-58','沿街商业的分层、红色门头和玻璃窗参考视频。门洞分隔与商铺陈设待核。'],
 textile11:['220954-55','220954-54','沿街服饰门面按已有商业楼落位。展示架、服装和货品为场景布置。'],
 stoneWing11:["221006-41","221006-44","220959-61","航拍两帧中定位了 11 个树池，另 1 个依间距推算。另一侧用相近的阵列推演。板缝、支架和树种为近景补充。"],
 grille11:["220959-46","221006-41","220959-57","实拍能辨认黄色防护网、交叉撑、木栏和双球灯。护网字样、种植边界和设施高度为推演。"],
 shade11:["220959-48","221006-44","220959-61","地面画面可见深棕色方柱和长椅，航拍中未辨认出棚面。仅在新貌图层沿灯列示意，年代和实际位置仍待核。"],
 standTop11:['220926-10','221006-19','220926-14','主席台正面有一排开窗，蓝色压型板覆盖钢梁，两侧接红阶和绿黄看台。几何按视频比例推演。'],
 park11:['221006-44','221006-38','220957-59','南广场公开点和卫星影像的亮色铺地约束了轴线。扇形铺装、绿化和坡度衔接按视频推演。'],
 derrick11:['221006-38','221006-41','220957-57','红色斜架、平台和黄色构件来自山脊航拍。可沿后梯上到平台，钢架尺寸与平台标高待测。'],
 pergola11:['221006-44','221006-36','沿扇形台地外缘布置的廊架。位置与开间关系依据山体和画面推演。'],
 brick10:['220957-11','220957-12','220951-46','按老矿区办公建筑的窗间墙、红窗和檐口做法制作。无法据此确认原矿办大楼的地址。']
};
const story11={id:null,preview:false,frame:null,links:[],nearest:null,mode:'',memo:null,returnMap:false};
function placeCard11(id){
 const fly=fly8.get(id),t=targets11.find(e=>e.id===id);
 if(fly){
  let [k,title,src,sec,site]=fly;
  const note=site==='rail'?'老站使用独立的局部坐标。货场、股道、车列和仓库按实拍关系推演，未绑定到未经确认的地块。':
   site==='park'?'依山脊、植被与蓝色屋面辨认视线关系。广场和厂区结合公开影像绘制，飞行高度和镜头轨迹为推算。':
   '这是用实拍特征安排的游戏航线。建筑取自地图轮廓，机位和镜头运动为推演，实拍画面仅供辨认环境。';
  let more={tower:'row10',hongqi:'flats10',guosha:'commune10',school:'rose11',hospital:'clinic10',middle:'foot',park:'park11',rail:'rail'}[site];
  const detail={officeAirH11:"officeH11",beltSky11:"belt11",trussAir11:"truss11",plazaTrack11:"basket11",plazaBack11:"blue11",red81Sky:'gate81',gateAir11:'railgate11',craneAir11:'lifting11',railEast11:'eastStore11',speedAir11:'viaduct11',bridgeSouth11:'level11',depot:'fold11',warehouse11:'fold11',yard8:'repair11',freight:'cargo11',engineAir11:'steam11',redRoof11:'repair11',oldWarehouse11:'station11',plantPan11:'worksView11',westOffice11:'officeView11',wing11:'stoneWing11',terrace11:'grille11',bankSky11:'courtyard11',westCourt11:'twins11',millSky11:'millApron11'}[id];
  if(detail){
   const row=fieldNotes11[detail];
   return {id:k,title,flight:true,local:false,type:'航拍',links:[...new Set([src+'-'+sec,...row.slice(0,-1)])],note:row.at(-1)}
  }
  const extras=more==='rail'?['221002-13','220957-36','221006-52']:(fieldNotes11[more]||[]).slice(0,-1);
  return {id:k,title,flight:true,local:site==='rail',type:'航拍',links:[src+'-'+sec,...extras],note}
 }
 if(t){
  const n=fieldNotes11[id]||[];
  return {...t,links:n.slice(0,-1),note:n.at(-1)||t.type}
 }
 return null
}
function frameTitle11(k){
 if(!k)return '';
 if(k.startsWith('photo_'))return '资料照片 · '+(k.includes('hospital')?'门诊':k.includes('primary')?'小学':k.includes('high')?'中学':'广场');
 let [a,b]=k.split('-');return ({rain:'雨天闲逛',iron:'矿区纪行'}[a]||a)+' · '+b.replace('_','.')+' 秒'
}
function localStory11(){
 if(fly8.has(spot6))return placeCard11(spot6);
 const [near,dist]=nearestPlace11();
 const [g]=nearest9(cx,cy,1,true);
 const assigned=targets11.find(q=>q.id===spot6);
 if(assigned&&Math.hypot(assigned.x-cx,assigned.y-cy)<9.5)return placeCard11(spot6);
 if(dist<22)return placeCard11(near.id);
 const h=g?.r,k=h?.[0],rec=DISTRICT11.sources[k];
 if(h&&(dist>42||g.d<10||rec))return {id:k,title:h[1]||rec?.[1]||h[2]||'地图建筑',type:'附近建筑',links:rec?[rec[0]]:[],note:rec?.[2]||'此处只有建筑轮廓和资料高度。立面为类型推演，没有找到可核对的原片。'};
 return placeCard11(near.id)
}
function showOriginal11(k){
 offerMatch11(k);
 const file=k&&FRAMES11[k];
 $('videoBox11').hidden=!file;
 if(file){
  $('evidence7').src=file;$('evidence7').alt='原片 · '+frameTitle11(k);
  $('sourceLink11').href=file;
  $('capOrig11').textContent=frameTitle11(k)+(k.includes('photo')?'':' · 视频取帧');
  for(let b of $('altRefs11').children)b.classList.toggle('isRead11',b.dataset.k===k)
 }else $('evidence7').removeAttribute('src')
}
function bookSection11(album=false){
 if(album)resetMatch11();
 $('albumPane11').hidden=!album;$('readPanel11').hidden=!!album;
 $('albumTab11').classList.toggle('isRead11',album);
 $('readTab11').classList.toggle('isRead11',!album);
 $('bookCount11').textContent=Object.keys(footprints11).length;
 $('detail7').scrollTop=0;
 if(album)fillAlbum11()
}
function fillAlbum11(){
 const box=$('albumGrid11');box.replaceChildren();
 const cards=targets11.concat(AIR8.map(([id])=>placeCard11(id)));
 let count=cards.filter(t=>footprints11[t.id]).length;
 $('albumDesc11').textContent='已收录 '+count+' / '+cards.length+' 处街景与航拍。选择一张照片查看记录，浅色地名可直接前往。';
 const other=Object.keys(footprints11).filter(k=>ids.has(k)).map(id=>({id,title:footprints11[id].title,type:'地图建筑'}));
 for(let t of [...cards,...other].sort((a,b)=>(footprints11[b.id]?.time||0)-(footprints11[a.id]?.time||0))){
  const data=footprints11[t.id],b=document.createElement('button'),name=document.createElement('b'),sub=document.createElement('span');
  if(data){
   const im=document.createElement('img');im.alt='漫游截帧';im.src=data.thumb;b.append(im);
   sub.textContent='✓ '+data.caption;b.className='visited11';b.onclick=()=>openStory11(t.id,true)
  }else{
   b.style.paddingTop='13px';sub.textContent=t.flight?'起飞 ↗':'前往 ↗';b.onclick=()=>goFromBook11(t.id)
  }
  name.textContent=t.title;b.append(name,sub);box.append(b)
 }
}
function goFromBook11(id){
 let t=placeCard11(id);
 if(!t&&ids.has(id))t=choice11(B[ids.get(id)]);
 if(!t)return;
 $('detail7').close();jump11(t)
}
// The entrance pier can be farther from the apartment than from a small outbuilding.
const photoShapes11={
 alley81:['HL-9269B20B4','CMAB 576-572',164.78,-924.92,18.54,'巷侧厨房与山墙'],
 bend81:['HL-48D4ACB9F','CMAB 576-569',130.61,-915.716,25.22,'沿坡住宅'],
 court82:['HL-48D4ACB9F','CMAB 576-569',130.61,-915.716,25.22,'沿坡住宅'],
 shed82:['HL-C0BF32C30','EAB-XT-169146',138.46,-884.26,2.9,'院内低矮附房'],
 gate81:['HL-CDE5AAC81','CMAB 576-573',166.27,-904.16,19.78,'原合并轮廓'],
 hall81:['HL-CDE5AAC81','CMAB 576-573',166.27,-904.16,19.78,'原合并轮廓']
};
function matchShape11(id){
 const entry=photoShapes11[id];
 if(!entry||!ids.has(entry[0]))return null;
 const r=B[ids.get(entry[0])];
 return {r,subject:entry}
}
const yardMeasures11={
 belt11:['高架输送廊','两塔间净跨','约 39.8 m','梁底高差','约 9.4 m'],
 hopper11:['料仓与外梯','端面宽度','约 5.6 m','纵向进深','约 17.2 m'],
 yellow11:['老厂桥头','桥栏净距','约 6.5 m','护栏高度','约 1.0 m'],
 truss11:['敞口长料棚','排架跨度','约 24.9 m','参照轮廓','HL-C9C7881E8']
};
function catalog11(closest,local){
 const box=$('bookHouse11');box.replaceChildren();
 const row=(a,b)=>{let l=document.createElement('div'),s=document.createElement('span');s.textContent=a;l.append(s,document.createTextNode(b));box.append(l)};
 const tag=document.createElement('b');box.append(tag);
 const site11=yardMeasures11[story11.id];
 if(site11){
  tag.textContent=site11[0]+' · 影像推算';
  row(site11[1],site11[2]);row(site11[3],site11[4]);row('地图定位','长料棚轴线推定');
  const info=document.createElement('small');info.textContent='六帧联合估算，厂址及尺寸未经实测。';box.append(info);
  return
 }
 if(closest?.subject){
  const [hl,name,x,y,h,source]=closest.subject;
  tag.textContent=name+' · 对应楼体';
  row('图源编号',hl);row('楼高推算',h.toFixed(1)+' m');row('核对范围',source);
  const [lon,lat]=ll9(x,y),info=document.createElement('small');
  info.textContent='取景参照点 · WGS84 '+lon.toFixed(6)+' , '+lat.toFixed(6);box.append(info);
  return
 }
 if(local){tag.textContent='老站 · 独立场景';row('定位依据','实拍视频');row('空间关系','局部坐标');return}
 if(!closest){
  const v=fly8.get(story11.id),site=targets11.find(t=>t.id===story11.id),p=v?v[5]:site?[site.x,site.y,ground(site.x,site.y)]:[cx,cy,cz];
  tag.textContent=(v?'航拍机位':'手记位置')+' · WGS84';
  let [lon,lat]=ll9(...p);row('经度',lon.toFixed(6));row('纬度',lat.toFixed(6));row('海拔约',Math.round(p[2]+63)+' m');return
 }
 const {r,d}=closest;
 tag.textContent=r[0]+(Number.isFinite(d)?' · 附近轮廓':'');
 row('资料高度',r[7].toFixed(1)+' m');row('图源面积',Math.round(r[9])+' m²');
 if(Number.isFinite(d))row('距外墙约',meters11(d));
 const [lon,lat]=ll9(r[4],r[5]);let hint=document.createElement('small');
 hint.textContent='轮廓代表点 · WGS84 '+lon.toFixed(6)+' , '+lat.toFixed(6);box.append(hint)
}
function openStory11(id=null,memory=false){
 const modal=$('detail7');
 if(!ready)return;
 const preview=typeof id==='string',memo=memory&&footprints11[id];
 const card=preview?placeCard11(id)||(memo&&{id,title:memo.title,links:[memo.source],type:'地图建筑',note:memo.note}):localStory11();
 if(!card)return;
 idleRide11();stopFly8();popup11('');document.exitPointerLock?.();
 story11.frame=null;
 let snap=null;
 if(!preview){
  draw();
  const im=active7?$('wg7'):canvas;
  try{snap=im.toDataURL('image/jpeg',.95)}catch{}
 }else if(memo)snap=memo.thumb;
 const k=card.id,flight=card.flight;
 const close=flight||yardMeasures11[k]?null:matchShape11(k)|| (preview?(ids.has(memo?.building)?{r:B[ids.get(memo.building)]}:null):nearest9(cx,cy,1,true)[0]);
 const links=[...new Set(card.links.filter(f=>FRAMES11[f]))].slice(0,4);
 const caption=(memo?memo.caption:($('clock11').textContent+' · '+$('wx11').textContent));
 Object.assign(story11,{id:k,preview,frame:snap,links,nearest:close?.r,caption,title:card.title,note:card.note});
 $('name7').textContent=card.title;$('desc7').textContent=card.note;
 $('sheetCode11').textContent=(flight?'空中取景':card.type)+(memo?'　/　已收录':preview?'　/　原片预览':'　/　游戏现场');
 $('altRefs11').replaceChildren();
 for(let ref of links){
  const button=document.createElement('button');button.textContent=frameTitle11(ref);
  button.dataset.k=ref;button.onclick=()=>showOriginal11(ref);
  $('altRefs11').append(button)
 }
 $('altRefs11').hidden=links.length<=1;showOriginal11(links[0]);
 $('snapBox11').hidden=!snap;$('diptych11').hidden=!snap&&!links.length;
 if(snap){$('snapshot11').src=snap;$('capGame11').textContent=(memo?'足迹':'实时渲染')+' · '+caption}
 catalog11(close,card.local);
 $('record7').hidden=!close;$('trail11').hidden=!!preview;
 $('stampLabel11').textContent=preview?(flight?'起飞':'前往这里'):footprints11[k]?'更新足迹':'收录此刻';
 $('stamp11').disabled=!preview&&!snap;
 $('stamp11').onclick=preview?()=>goFromBook11(k):collect11;
 $('trail11').textContent=flight?'下一组航拍':'导航到下一站';
 $('trail11').onclick=()=>{
  if(flight){
   const j=AIR8.findIndex(r=>r[0]===k);goFromBook11(AIR8[(j+1)%AIR8.length][0]);return
  }
  const list=targets11.filter(t=>t.id!==k&&Math.hypot(t.x-cx,t.y-cy)>8)
   .sort((a,b)=>Number(!!footprints11[a.id])-Number(!!footprints11[b.id])||Math.hypot(a.x-cx,a.y-cy)-Math.hypot(b.x-cx,b.y-cy));
  if(!list.length)return;
  $('detail7').close();if(!free7())mode11('walk');selectRoute11(list[0]);hud11(true);toast11('下一站　'+list[0].title)
 };
 if(!modal.open)modal.showModal();
 bookSection11(false);$('readTab11').focus({preventScroll:true});
}
async function collect11(){
 const r={...story11};
 if(!r.frame||r.preview)return;
 const pic=new Image();pic.src=r.frame;
 try{await pic.decode()}catch{return}
 if(story11.id!==r.id)return;
 const c=document.createElement('canvas');c.width=470;c.height=Math.round(470*pic.height/pic.width);
 const ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(pic,0,0,c.width,c.height);
 const entry={title:r.title,caption:r.caption,note:r.note,source:r.links[0],time:Date.now(),building:r.nearest?.[0],thumb:c.toDataURL('image/jpeg',.81)};
 footprints11[r.id]=entry;
 let saved=true;
 try{localStorage.setItem(bookKey11,JSON.stringify(footprints11))}catch{saved=false}
 $('stampLabel11').textContent=saved?'已收录 ✓':'已收录至本次漫游';
 $('bookCount11').textContent=Object.keys(footprints11).length;
}
function setupBook11(){
 $('readTab11').onclick=()=>bookSection11(false);
 $('albumTab11').onclick=()=>bookSection11(true);
 $('record7').onclick=()=>{
  let row=story11.nearest;if(!row)return;
  $('detail7').close();openSurvey11({id:'mark',house:row[0]})
 };
 $('detail7').addEventListener('close',()=>{
  $('snapshot11').removeAttribute('src');story11.frame=null;
  if($('atlas11').open)entries11()
 });
 $('detail7').addEventListener('click',e=>{
  if(e.target!==$('detail7'))return;
  const r=e.target.getBoundingClientRect();
  if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)$('detail7').close()
 })
}

// A comparison uses the live renderer. Source frames are only DOM elements inside
// the notebook. Player position, movement, lighting and save slot are never changed.
const matches11={
 'iron-152_84':[-569.532549,392.720006,5.309866,-0.139785,-0.243787,1.121492,1,864],
'iron-154_42':[-568.857273,392.219754,5.335686,-0.127331,-0.242477,1.121492,1,864],
'iron-159_94':[-561.895619,389.592978,5.074956,-0.0649,-0.299138,1.121492,1,864],
 'iron-312':[-598.881378,373.329925,2.192866,-2.07627,-0.306265,1.200742,1,865],
'iron-317':[-601.053301,368.944389,2.227479,-1.972154,-0.310481,1.200742,1,865],
'iron-306':[-594.323969,376.039143,2.007456,-2.642748,-0.101519,1.200742,1,865],
'iron-282':[-576.965094,384.278743,2.645992,-2.656129,-0.177013,1.170387,1,865],
'iron-222':[-579.600078,381.998965,2.649379,-2.400025,-0.253752,1.170387,1,865],
'iron-266_65':[-563.517814,391.97292,2.309996,-2.664138,-0.075569,1.170387,1,865],
 '221006-47_16':[-115.665708,-558.612147,9.253103,-2.19108,-0.027463,1.553163,0,835,1.7777777777777777,false],
'221006-48_38':[-117.010357,-559.514524,9.320395,-2.237069,-0.024599,1.553163,0,835,1.7777777777777777,false],
 '221006-13_18':[-65.791053,-444.197591,81.307061,-1.62142,0.489677,1.645223,0,929,1.7777777777777777,false],
'221006-14_26':[-67.372297,-459.108328,79.554051,-1.614061,0.488974,1.645223,0,929,1.7777777777777777,false],
'220957-64_05':[-273.673373,-733.838677,103.292675,1.106315,0.179174,1.740579,0,929,1.7777777777777777,false],
 'rain-79':[139.088282,-916.852871,24.069346,2.347618,-0.007013,1.639156,4,730],
 'rain-87':[137.643795,-915.701468,22.426642,2.864217,-0.113331,1.639156,4,730],
 'rain-91':[136.467887,-915.732572,22.528113,2.071876,0.012863,1.639156,4,730],
 'rain-94':[135.243198,-913.167277,21.698374,1.860234,-0.00968,1.639156,4,730],
 'rain-97':[136.857837,-912.703956,21.631924,1.870156,-0.037161,1.639156,4,730],
 'rain-106':[134.66382,-901.718845,21.227593,1.610039,-0.026167,1.639156,4,730],
 'rain-39':[186.407309,-923.5756,23.337014,3.1105544,-0.1153353,1.8258974,4,730],
 'rain-48':[177.619061,-923.180201,23.907859,3.1164801,-0.0175904,1.8258974,4,730],
 'rain-49':[176.951234,-923.15044,23.655351,3.2197282,-0.0811863,1.8258974,4,730],
 'rain-58':[170.700658,-923.921488,23.350283,3.2555588,-0.0430047,1.8258974,4,730],
 'rain-21_17':[205.583781,-907.952244,21.228977,2.706191,-.047497,2.109052,4,730],
 'rain-28_64':[201.456213,-903.057469,21.573345,2.921416,-.094957,2.109052,4,730],
 'rain-30':[201.165575,-903.138712,21.536921,3.045781,-.193277,2.109052,4,730],
 'rain-33_15':[202.070172,-903.19501,21.361151,2.985179,-.363983,2.109052,4,730]
};
for(const [k,pose]of Object.entries(matches11)){
 SIX.poses['align-'+k]=[...pose.slice(0,5),pose[5]*18]
}
const match11={serial:0,source:null,capturing:null,visible:false};
function borrowMatch11(){
 const src=match11.capturing;if(!src)return null;
 const temp='align-'+src,v=matches11[src],camera=SIX.poses[temp];
 const saved=[spot6,walking,cx,cy,cz,heading,elev,minutes7,span,clay,rig11.zoom,rig11.frame,drive11.active,drive11.visible,ride10.motor,ride10.bike,live7];
 const weather={...climate10},epoch=fused;
 if(typeof v[9]==='boolean')fused=v[9];
 spot6=temp;walking=true;[cx,cy,cz,heading,elev]=camera;
 minutes7=v[7];span=82;clay=false;live7=false;
 drive11.active=drive11.visible=ride10.motor=ride10.bike=false;
 const frameAspect=v[8]||16/9;
 // The shader uses the horizontal field of view. For wider windows the centre
 // is cropped to the source aspect after rendering, without stretching either image.
 rig11.zoom=Math.min(1,frameAspect*canvas.height/canvas.width);
 [climate10.cloud,climate10.rain,climate10.mist,climate10.wind]=settings10[v[6]];
 climate10.wet=wetness11(climate10.rain);
 return ()=>{
  [spot6,walking,cx,cy,cz,heading,elev,minutes7,span,clay,rig11.zoom,rig11.frame,drive11.active,drive11.visible,ride10.motor,ride10.bike,live7]=saved;
  fused=epoch;Object.assign(climate10,weather)
 }
}
function resetMatch11(){
 ++match11.serial;
 const active=!!match11.capturing;
 match11.capturing=null;match11.visible=false;
 $('aligned11').hidden=true;$('match11').disabled=false;
 $('match11').textContent='对齐机位';$('diptych11').hidden=!story11.frame&&!story11.links.length;
 $('matchLens11').removeAttribute('src');
 if(active&&ready)redraw(true)
}
function offerMatch11(key){
 resetMatch11();match11.source=key;
 $('matchControls11').hidden=!(matches11[key]&&FRAMES11[key]&&$('showB').checked)
}
function splitMatch11(){
 const x=+$('matchCut11').value;
 $('matchField11').style.setProperty('--split11',x+'%');
 $('matchCut11').setAttribute('aria-valuetext','原片占 '+x+'%')
}
function alignedSnap11(src,frame){
 const ratio=matches11[src][8]||16/9,h=Math.min(frame.height,Math.floor(frame.width/ratio)),w=Math.floor(h*ratio);
 const im=document.createElement('canvas');im.width=w;im.height=h;
 im.getContext('2d',{alpha:false}).drawImage(frame,Math.floor((frame.width-w)*.5),Math.floor((frame.height-h)*.5),w,h,0,0,w,h);
 return im.toDataURL('image/jpeg',.972)
}
async function requestMatch11(){
 if(match11.visible){resetMatch11();return}
 const src=match11.source,serial=++match11.serial,button=$('match11');
 if(!(matches11[src]&&FRAMES11[src])||!$('detail7').open)return;
 const next=()=>new Promise(r=>requestAnimationFrame(r));
 const stale=()=>serial!==match11.serial||!$('detail7').open;
 button.textContent='正在取景…';button.disabled=true;
 const original=$('matchRef11');original.src=FRAMES11[src];
 try{
  await original.decode();if(stale())return;
  match11.capturing=src;dirty=true;draw();
  const deadline=performance.now()+21000;
  for(let still=0;still<3;){
   await next();if(stale())return;
   const [,,requests,queue,bad]=healthMap();
   if(bad||performance.now()>deadline)throw Error('取景分块未就绪');
   if(!dirty&&!requests&&!queue)still++;else still=0;
   draw()
  }
  for(let n=0;n<6;n++){
   if(stale())return;
   draw();if(active7&&n===3)await wg7.queue.onSubmittedWorkDone()
  }
  if(stale())return;
  const frame=active7?$('wg7'):canvas;
  $('matchLens11').src=alignedSnap11(src,frame);
  $('matchField11').style.aspectRatio=String(matches11[src][8]||16/9);
  $('matchNote11').textContent=frameTitle11(src)+'　·　'+(active7?'WebGPU':'WebGL')+' 实时取景　·　位置推定';
  $('matchCut11').value=50;splitMatch11();
  $('diptych11').hidden=true;$('aligned11').hidden=false;
  match11.visible=true;button.textContent='返回并排';
  $('detail7').scrollTop=0
 }catch(e){if(!stale()){button.textContent='重新取景';console.warn('场景对照未完成',e)}}
 finally{
  if(serial===match11.serial){match11.capturing=null;button.disabled=false;redraw(true)}
 }
}
$('match11').onclick=requestMatch11;
$('matchCut11').oninput=splitMatch11;
$('detail7').addEventListener('close',resetMatch11);

// The open court is present only on the modern layer. The artist's metre
// dimensions and shot simulation share a frame, with the local +z away from
// the selected rim and the local +x towards the player's right.
const hoops11={phase:'',mesh:null,best:0,shots:[]};
function hoopZone11(){
 const q=DISTRICT11.basket;
 return q?.rim>0&&!fused&&walking&&!deck11.intro&&!rail8()&&motionMode11()==='walk'&&!excursion11.on&&
   Math.abs(q.x-cx)<q.halfLength+3.4&&Math.abs(q.y-cy)<q.halfWidth+2.61
}
function hoopWorld11(p){
 const q=DISTRICT11.basket,s=hoops11.s;
 return [q.x-s*p.z,q.y-s*p.x,q.z+p.y]
}
function hoopLocal11(x,y,z){
 const q=DISTRICT11.basket,s=hoops11.s;
 return {x:s*(q.y-y),y:z-q.z,z:s*(q.x-x)}
}
function hoopSound11(k,v){
 if(!audio11.ctx||!audio11.on)return;
 let at=audio11.ctx.currentTime,w=clamp(v*.044,.04,.46);
 if(k==='floor'){objectSound11(194,72,at,.116,w);tap11(913,.059,w*.47)}
 if(k==='board'||k==='post'){objectSound11(312,92,at,.166,w);tap11(1723,.071,w)}
 if(k==='rim'){objectSound11(909,698,at,.36,w*.56,.008,'triangle');objectSound11(1444,1405,at,.14,w*.4)}
 if(k==='net')tap11(3794,.31,w*.56)
}
function hoopContact11(k,v){
 let o=hoops11;
 if(k==='rim'||k==='board'||k==='post')o[k]=true;
 if(k==='made'){
  o.scored=true;o.goals++;o.points+=o.value;
  o.result=o.board?'打板命中':o.rim?'颠进篮筐':'空心入网'
 }
 if(!o.scored&&k==='floor')o.result=o.rim?'弹框而出':o.board?'打板偏出':o.power<-.02?'力度偏轻':o.power>.02?'力度偏重':'偏出';
 if(k==='out')o.out=true;
 if(!o.out)hoopSound11(k,v)
}
function hoopExit11(){
 let o=hoops11;
 if(!o.phase)return;
 const same=motionMode11()==='walk'&&Math.hypot(cx-o.x,cy-o.y)<1.1;
 if(same){
  [cx,cy,cz,heading,elev]=o.home;rig11.facing=rig11.bearing=heading;rig11.step=0;ride10.v=0;
 }
 Object.assign(rig11,o.lens);rig11.suspension=null;
 o.phase='';o.held=false;o.solver=null;
 $('pitch11').classList.remove('hoops11');kickHUD11();redraw(true)
}
function hoopRound11(){
 const o=hoops11,q=DISTRICT11.basket;
 const [side,back,drift]=[[0,4.524,0],[2.88,3.892,.038],[-3.42,4.364,-.052],[.37,7.345,.04],[-5.15,5.076,-.049]][o.index];
 const [x,y,z]=hoopWorld11({x:side,y:1.653,z:back-q.rim});
 const theta=Math.atan2(q.y-y,q.x+o.s*q.rim-x);
 Object.assign(o,{phase:'aim',time:0,charge:0,held:false,force:0,x,y,theta,aim:drift,
  result:'',scored:false,board:false,rim:false,post:false,out:false,angle:0,dist:Math.hypot(side,back),
  value:Math.hypot(side,back)>6.721?3:2,power:0});
 o.solver=XMHoopPhysics({court:q,wet:climate10.wet,onEvent:hoopContact11});
 cx=x;cy=y;cz=z;heading=theta+drift;
 rig11.facing=rig11.bearing=heading;rig11.step=0;rig11.tilt=.045;elev=-.186;
 rig11.zoom=1.196;rig11.orbit=0;rig11.suspension=null;hoopPose11();hoopHUD11();redraw(true)
}
function hoopStart11(){
 const o=hoops11;if(!hoopZone11())return;
 if(!o.phase){
  o.home=[cx,cy,cz,heading,elev];o.s=cx>=DISTRICT11.basket.x?1:-1;
  const {tilt,zoom,third,distance,orbit}=rig11;o.lens={tilt,zoom,third,distance,orbit}
 }
 idleRide11();selectRoute11(null);popup11('');rig11.air=rig11.vertical=0;
 rig11.third=true;rig11.distance=3.12;
 try{o.best=+localStorage.getItem('xm.basket11')||0}catch{}
 o.points=o.goals=o.index=0;o.shots=[];hoopRound11()
}
function hoopDown11(){
 const o=hoops11;
 if(!o.phase||o.phase==='done')return hoopStart11();
 if(o.phase==='aim'&&!o.held){o.held=true;o.charge=0;o.force=0;hoopHUD11()}
}
function hoopUp11(cancel){
 const o=hoops11;
 if(o.phase!=='aim'||!o.held)return;
 o.held=false;
 if(cancel||optics11.locked||document.querySelector('dialog[open]')){o.force=0;return}
 o.phase='lift';o.time=0;hoopHUD11()
}
function hoopPose11(){
 const o=hoops11;
 const f=o.phase==='lift'?clamp(o.time/.286,0,1):o.phase==='air'?1:0;
 o.bend=o.phase==='aim'&&o.held?Math.min(1,o.charge/.31):o.phase==='lift'?1-f:0;
 o.lift=f*f*(3-2*f);
 o.hold=o.phase==='air'?clamp(1-(o.time-.355)/.588,0,1):o.lift;
 const t=o.hold,b=o.bend;
 o.pose=[.412-.105*t-.064*b,-.041-.046*t,1.19+.85*t-.204*b];
 if(o.phase==='aim'||o.phase==='lift'){
  let [d,r,h]=o.pose;
  o.pos=[o.x+d*Math.cos(heading)-r*Math.sin(heading),o.y+d*Math.sin(heading)+r*Math.cos(heading),DISTRICT11.basket.z+h]
 }
}
function hoopLaunch11(){
 const o=hoops11;
 const p=hoopLocal11(...o.pos);
 // A green release has a small real tolerance. Excess or deficiency
 // changes the initial velocity, never the flight after release.
 o.power=(o.force-.656)*.423;
 const v=o.solver.velocity(p,o.aim,o.power);
 o.speed=Math.hypot(v.x,v.y,v.z);
 o.solver.launch(p,v);o.phase='air';o.time=0;
 if(audio11.on&&audio11.ctx)tap11(793,.127,.074)
}
function hoopTick11(dt){
 const o=hoops11;
 if(!o.phase)return;
 if(!hoopZone11()||Math.hypot(cx-o.x,cy-o.y)>.24||nav11.target||Math.abs(ride10.joyX)+Math.abs(ride10.joyY)>.16){hoopExit11();return}
 o.time+=dt;
 if(o.phase==='aim'){
  o.aim=clamp(angle11(heading-o.theta),-.17,.17);
  if(o.held){o.charge+=dt;o.force=1-Math.abs(1-o.charge%2)}
 }
 heading=o.theta+o.aim;rig11.bearing=rig11.facing=heading;
 hoopPose11();
 if(o.phase==='lift'&&o.time>=.286)hoopLaunch11();
 if(o.phase==='air'){
  const b=o.solver.step(dt);o.pos=hoopWorld11(b);o.angle+=dt*Math.hypot(b.wx,b.wy,b.wz);
  if(o.time>2.53||o.out&&o.time>1.374){
   o.shots.push({made:o.scored,rim:o.rim,board:o.board,dist:o.dist,aim:o.aim,power:o.power});
   if(++o.index===5){
    o.phase='done';o.best=Math.max(o.points,o.best);
    try{localStorage.setItem('xm.basket11',String(o.best))}catch{}
   }else hoopRound11()
  }
 }
 let peak=o.phase==='air'?Math.sin(PI*clamp(o.time/(.848+.106*o.dist),0,1)):0;
 if(!rig11.third){
  elev=mix11(elev,-.186-.53*peak,5.71,dt);rig11.zoom=mix11(rig11.zoom,1.118,4.75,dt)
 }else{
  rig11.tilt=mix11(rig11.tilt,.044-.296*peak,7.42,dt);
  rig11.zoom=mix11(rig11.zoom,o.phase==='air'?1.128:1.221,3.71,dt)
 }
 hoopHUD11();redraw()
}
function hoopHUD11(){
 const o=hoops11,p=$('pitch11');
 p.classList.add('hoops11');p.hidden=!!deck11.panel||optics11.locked;
 if(p.hidden)return;
 $('kickInfo11').hidden=$('quitKick11').hidden=false;
 const done=o.phase==='done',aim=o.phase==='aim';
 const dist=Math.round(o.dist*100*Math.tan(Math.abs(o.aim)));
 const msg=dist<=6?'方向合适':(o.aim>0?'向右调 ':'向左调 ')+dist+' cm';
 const write=(id,s)=>{if($(id).textContent!==s)$(id).textContent=s};
 write('strike11',done?'再来五球　K':aim?o.held?'绿区松开':'按住蓄力　K':o.result||'出手');
 write('kickScore11',done?'本轮 '+o.points+' 分　最佳 '+o.best+' 分':(o.index+1)+' / 5　'+o.dist.toFixed(1)+' m　'+o.points+' 分');
 write('kickHint11',done?o.shots.map(k=>k.made?'●':'○').join('　'):aim?'← →　'+msg:o.phase==='lift'?'起手':(o.speed*3.6).toFixed(1)+' km/h　'+(o.scored?'+'+o.value+' 分':''));
 const t=$('force11');t.style.transform='scaleX('+o.force+')';t.style.background=Math.abs(o.force-.656)<.036?'#b6ffd1':'#ffe0ab'
}

// The district mesh is built in this same coordinate frame (athletics11.py).
// All distances are metres. A positive Y offset is to the left of the striker.
const track11=.0349;
function pitchPoint11(x,y,a=track11){
 const u=Math.cos(a),v=Math.sin(a);return [153+x*u-y*v,-1106+x*v+y*u]
}
function runnerPose11(p,dt){
 const r=34.248+1.088*(p.lane+.5),u=PI*r,L=172+2*u;
 const find=t=>{
  t=(t%L+L)%L;
  const s=t<L*.5?1:-1;if(s<0)t-=L*.5;
  const a=t<86?0:(t-86)/r;
  const [x,y]=pitchPoint11(s*((t<86?t-43:43)+r*Math.sin(a)),-s*r*Math.cos(a));
  return {x,y,angle:track11+a+(s<0?PI:0)}
 };
 let d=p.speed*dt*(1-.141*climate10.wet),q=find(p.s+d);
 if(dt&&free7()&&(q.x-cx)**2+(q.y-cy)**2<.94**2){p.walk11=false;return}
 p.s+=d;p.walk11=true;Object.assign(p,q);p.yaw11=p.angle
}
function runners11(){
 for(let [i,n,lane] of [[408,29,0],[414,242,2],[417,251,3],[420,321,1],[425,71,5]]){
  const p={i,s:n,speed:2.19+(i%7)*.156,lane,jog:true,walk11:true};
  runnerPose11(p,0);people7.push(p)
 }
}
const kick11={state:'',clock:0,mesh:null,run:0,best:0,index:0};
function kickZone11(){
 return walking&&!deck11.intro&&motionMode11()==='walk'&&!rail8()&&!excursion11.on&&
 Math.abs(cy+1106)<53&&Math.abs(cx-153)<88&&Math.hypot(Math.max(0,Math.abs(cx-153)-43),cy+1106)<54
}
function kickHome11(){
 const k=kick11;
 if(k.state===''){return}
 const same=motionMode11()==='walk'&&Math.hypot(cx-k.cx,cy-k.cy)<4;
 if(same){
  [cx,cy,cz,heading,elev]=k.home;Object.assign(rig11,k.lens);
  rig11.facing=rig11.bearing=heading;rig11.step=0;ride10.v=0
 }
 k.state='';k.run=0;k.clock=0;k.pressed=false;kickHUD11();redraw(true)
}
function kickLine11(){
 const k=kick11;
 Object.assign(k,{state:'aim',clock:0,run:0,force:0,aim:0,touch:0,post:false,held:false,net:false,result:'',reaction:null,
  ball:[40,0,.134],vel:[0,0,0],spin:0,yaw:0,guard:0,dive:0,lean:0});
 heading=k.axis;elev=.251;rig11.tilt=.235;rig11.orbit=0;rig11.zoom=1.08;
 kickPosition11();kickHUD11();redraw(true)
}
function kickPosition11(){
 const k=kick11;
 const u=Math.cos(k.aim),v=Math.sin(k.aim);
 const d=2.726-2.33*k.run;
 [cx,cy]=pitchPoint11(40-d*u-.108*v,-d*v+.108*u,k.axis);
 cz=surface7(cx,cy)[0]+1.66;k.cx=cx;k.cy=cy;heading=k.axis+k.aim;
 rig11.facing=rig11.bearing=heading
}
function kickStart11(){
 if(!kickZone11())return;
 const k=kick11;
 if(!k.state){
   k.home=[cx,cy,cz,heading,elev];
   const {tilt,zoom,third,distance,orbit}=rig11;
   k.lens={tilt,zoom,third,distance,orbit};
   k.axis=track11+((cx-153)*Math.cos(track11)+(cy+1106)*Math.sin(track11)<0?PI:0)
 }
 idleRide11();selectRoute11(null);popup11('');rig11.air=rig11.vertical=0;
 rig11.third=true;rig11.distance=3.472;
 try{k.best=+localStorage.getItem('xm.kickBest11')||0}catch{}
 k.index=k.goals=0;k.history=[];kickLine11()
}
function kickHUD11(){
 if(hoops11.phase)return hoopHUD11();
 if(optics11.locked){$('pitch11').hidden=true;return}
 const k=kick11,b=$('pitch11'),btn=$('strike11'),on=!!k.state;
 const passenger=coach11.aboard;
 const other=!on&&(hoopZone11()?{label:'广场投篮　K'}:railContext11());
 b.hidden=!on&&(!other&&!kickZone11()||!!deck11.panel||!!nav11.target&&!nav11.arrived&&!passenger);if(b.hidden)return;
 $('kickInfo11').hidden=!on&&!passenger;$('quitKick11').hidden=!on;
 b.classList.toggle('busRide11',passenger);
 if(passenger){
  const s=coach11,o=s.unit,moving=o.state==='cruise';
  const i=moving&&o.to?o.to.i:o.stop.i;
  const remain=o.to?Math.max(0,o.to.m-o.m):0;
  const ratio=1-remain/Math.max(.1,(o.to?.m||0)-o.stop.m);
  $('kickScore11').textContent='2 路　'+(moving?'下一站 · ':'本站 · ')+s.names[i];
  $('kickHint11').textContent=(moving?Math.ceil(remain)+' 米':o.to?'开往'+s.names[o.stop.d>0?2:0]:'终点站')+'　·　'+['前排','侧窗','车外'][s.view]+'  C';
  $('force11').style.transform='scaleX('+ratio+')';$('force11').style.background='#8bd9c3'
 }
 const aiming=k.state==='aim',done=k.state==='done';
 const label=other?other.label:!on?'点球练习　K':done?'再来一组　K':aiming?k.held?'松开射门':'按住蓄力　K':k.result||'射门';
 if(btn.textContent!==label)btn.textContent=label;
 if(on){
  const status=(done?'本轮 '+k.goals+' / 5　最佳 '+k.best:'第 '+(k.index+1)+' / 5 球　进球 '+k.goals);
  if($('kickScore11').textContent!==status)$('kickScore11').textContent=status;
  const arg=done?k.history.map(t=>t?'●':'○').join('　'):aiming?'拖动或 ← → 瞄准　'+(k.aim>.004?'左':k.aim<-.004?'右':'正中')+(Math.abs(k.aim)<.004?'':Math.abs(11*Math.tan(k.aim)).toFixed(1)+' m'):Math.round(k.v0*3.6)+' km/h';
  if($('kickHint11').textContent!==arg)$('kickHint11').textContent=arg;
  $('force11').style.transform='scaleX('+k.force+')';$('force11').style.background=k.force>.87?'#ffa16b':'#a0edbb'
 }
}
function bootDown11(){
 if(optics11.locked||optics11.busy)return;
 if(hoops11.phase||hoopZone11())return hoopDown11();
 const other=!kick11.state&&railContext11();if(other){other.action?.();return}
 const k=kick11;
 if(!k.state||k.state==='done'){kickStart11();return}
 if(k.state==='aim'){k.held=true;k.force=0;k.clock=0}
}
function bootUp11(cancel=false){
 if(hoops11.phase)return hoopUp11(cancel);
 const k=kick11;
 if(!k.held||k.state!=='aim')return;
 k.held=false;
 if(cancel||document.querySelector('dialog[open]')){k.force=0;return}
 k.state='run';k.clock=0;k.v0=10.84+16.68*k.force;kickHUD11()
}
function kickImpact11(type){
 if(!audio11.ctx||!audio11.on)return;
 const at=audio11.ctx.currentTime;
 if(type==='post')objectSound11(873,679,at,.44,.077,.012,'triangle');
 else if(type!=='net')objectSound11(type==='foot'?156:112,39,at,.153,type==='foot'?.31:.102);
 tap11(type==='net'?2446:1283,type==='net'?.24:.084,type==='foot'?.27:.114)
}
function kickFlight11(){
 const k=kick11,a=.054+.389*k.force**1.55,v=k.v0*Math.cos(a);
 k.vel=[v*Math.cos(k.aim),v*Math.sin(k.aim),k.v0*Math.sin(a)];
 k.yaw=k.aim;k.state='flight';k.clock=0;k.run=1;
 kickImpact11('foot')
}
function keeper11(k){
 let z=k.guard;
 if(k.state==='flight'&&k.clock>.204){
  if(!k.reaction){
   let a=k.ball[1]+k.vel[1]*(50.26-k.ball[0])/Math.max(k.vel[0],4.);
   k.reaction={start:z,y:clamp(a*.865+.247*Math.sin(k.index*8.461+.37),-2.345,2.345)}
  }
  const r=k.reaction,f=clamp((k.clock-.204)/.438,0,1);
  k.guard=r.start+(r.y-r.start)*Math.sin(f*PI*.5);
  k.dive=Math.sin(f*PI)*Math.min(1.,Math.abs(r.y-r.start)*.64);
  k.lean=clamp((r.y-r.start)*.52,-1,1)*k.dive
 }else if(k.state!=='done')k.guard=.395*Math.sin(k.touch*2.34+k.index*5.1)
}
function kickStep11(k,h){
 const b=k.ball,v=k.vel,r=.11;
 v[2]-=9.81*h;
 const drag=1-.013*h*Math.hypot(...v);
 for(let i=0;i<3;i++){v[i]*=drag;b[i]+=v[i]*h}
 k.spin+=h*Math.hypot(v[0],v[1])/r*(b[2]<.13?1:.23);k.yaw=Math.atan2(v[1],v[0]);
 // Damped floor, weather-dependent restitution and rolling friction.
 const base=r-(Math.abs(b[0])>52?.036:0);
 if(b[2]<base){
  b[2]=base;
  if(v[2]<-.59){
   if(v[2]<-2.15)kickImpact11('turf');
   v[2]*=-.54+.162*climate10.wet;v[0]*=.874;v[1]*=.874
  }else{
   v[2]=0;const f=Math.max(0,1-h*(2.478-.82*climate10.wet)/Math.max(.01,Math.hypot(...v)));
   v[0]*=f;v[1]*=f
  }
 }
 // Resolve posts as cylinders, shrink the open rectangle by the ball radius.
 for(let [axis,t] of [[1,3.717],[1,-3.717],[2,2.499]]){
  if(axis===2?Math.abs(b[1])>3.86:b[2]>2.651)continue;
  const x=b[0]-51,y=b[axis]-t,d=Math.hypot(x,y);
  if(d>=r+.057||d<.00001)continue;
  const u=x/d,w=y/d,s=u*v[0]+w*v[axis];
  if(s>=0)continue;
  b[0]=51+u*(r+.057);b[axis]=t+w*(r+.057);
  v[0]-=1.67*s*u;v[axis]-=1.67*s*w;k.post=true;kickImpact11('post')
 }
 // Keeper torso, feet and the two outstretched hands use the same pose as the rig.
 if(!k.net&&!k.saved&&Math.abs(b[0]-50.17)<.404&&v[0]>0){
  const y=b[1]-k.guard,z=b[2]-k.dive*.289,side=y+k.lean*(.80-z)*.61;
  if(z<1.74&&z>-.08&&Math.abs(side)<.342||Math.abs(side)<.836&&Math.abs(z-1.141)<.276){
   k.saved=true;k.result='扑出';v[0]*=-.36;v[1]+=side*2.337;v[2]*=.57;kickImpact11('turf')
  }
 }
 if(!k.net&&b[0]>51+r&&Math.abs(b[1])<3.717-r&&b[2]<2.499-r){
  k.net=true;k.goals++;k.result=k.post?'折射入网':'进球';k.history.push(1)
 }
 if(k.net){
  const x=53.16-r-.54*Math.max(0,b[2]-.065);
  if(b[0]>x){if(v[0]>4)kickImpact11('net');b[0]=x;v[0]=-Math.abs(v[0])*.135;v[1]*=.521;v[2]*=.21}
  if(b[0]>51&&Math.abs(b[1])>3.717-r){b[1]=Math.sign(b[1])*(3.717-r);v[1]*=-.235}
 }else if(!k.saved&&(b[0]>51.34||k.post&&v[0]<0||k.clock>1.7))k.result=k.post?'中柱':'偏出'
}
function matchTick11(dt){
 const k=kick11;
 if(!k.state)return;
 if(!kickZone11()||Math.hypot(cx-k.cx,cy-k.cy)>.235||nav11.target||Math.abs(ride10.joyX)+Math.abs(ride10.joyY)>.16){
  kickHome11();return
 }
 k.clock+=dt;k.touch+=dt;
 if(k.state==='aim'){
  k.aim=clamp(angle11(heading-k.axis),-.464,.464);
  if(k.held)k.force=1-Math.abs(1-(k.clock/1.07)%2);
  kickPosition11()
 }else if(k.state==='run'){
  k.run=clamp(k.clock/.649,0,1)**1.286;kickPosition11();
  rig11.step=.862;ride10.phase=k.run*PI*3.126;
  if(k.run>=1){kickFlight11();k.saved=false}
 }else if(k.state==='flight'){
  const n=Math.max(1,Math.ceil(dt*240));
  for(let j=0;j<n;j++)kickStep11(k,dt/n);
  if(k.clock>2.354){
   if(!k.net)k.history.push(0);
   k.index++;
   if(k.index===5){
    k.best=Math.max(k.goals,k.best);k.state='done';
    try{localStorage.setItem('xm.kickBest11',String(k.best))}catch{}
   }else kickLine11()
  }
 }
 if(!rig11.third){
  elev=mix11(elev,k.state==='aim'?.254:.077,6.13,dt);
  rig11.zoom=mix11(rig11.zoom,k.state==='aim'?1.04:1.284,4.4,dt)
 }else{
  rig11.tilt=mix11(rig11.tilt,k.state==='aim'?.238:.146,5.04,dt);
  rig11.zoom=mix11(rig11.zoom,k.state==='aim'?1.097:1.29,4.23,dt)
 }
 keeper11(k);kickHUD11();redraw()
}
function shootPose11(){
 const k=kick11,t=k.state==='run'?k.clock-.649:k.state==='flight'?k.clock:1;
 return t<-.225||t>.486?0:Math.sin((t+.038)*14.9)*Math.exp(-12*t*t)
}
function setupPitch11(){
 const b=$('strike11');
 b.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();b.setPointerCapture(e.pointerId);bootDown11()};
 b.onpointerup=()=>bootUp11();b.onlostpointercapture=()=>bootUp11(true);
 b.oncontextmenu=e=>e.preventDefault();
 b.onclick=e=>{if(e.detail===0){bootDown11();bootUp11()}};
 $('quitKick11').onclick=()=>hoops11.phase?hoopExit11():kickHome11()
}
window.addEventListener('keydown',e=>{
 if(!ready||!walking||deck11.intro||document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 const key=e.key.toLowerCase();
 if(key==='k'&&(kickZone11()||hoopZone11()||railContext11()?.key==='k')){
  e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)bootDown11()
 }
},true);
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='k')bootUp11()});
window.addEventListener('blur',()=>bootUp11(true));

const many11=(query)=>[...document.querySelectorAll(query)];
const prefs11=new URLSearchParams(location.search);
const deck11={intro:false,entered:false,slide:0,hud:0,mode:'',timer:0,tip:0,sound:0,panel:'',lastPaint:0,
 places:[['hotel11','鹤岭大厦',868,0],['headframe11','红架与山脊',607,0],['bankSky11','老十字街',907,0],['petal11','湘锰小学',837,0],['orbit','湘锰中学',979,0],['freight','老站货场',550,0],['avenue8','沿街商铺',1049,4],['rows11','红旗家属院',925,0],['gates11','湘鹤医院',621,0],['millSky11','厂房与扇形广场',782,1]],
 sky:['sun','overcast','rain','fog','drizzle','storm']};
function toast11(text){
 $('toast11').textContent=text;$('toast11').classList.add('show11');clearTimeout(deck11.timer);
 deck11.timer=setTimeout(()=>$('toast11').classList.remove('show11'),2650)
}
function hint11(custom){
 const s=$('hint11');
 const defaults={
  bus:'C 前排 / 侧窗 / 车外　 拖动环看　 K 按铃下车',
  car:'W 前进　 S 减速 / 倒车　 C 视角　 H 喇叭　 M 地图',
  moped:'W 加油　 A D 转向　 S 减速　 空格刹车　 C 视角　 J 巡游',
  cycle:'W 骑行　 A D 转向　 空格刹车　 C 视角　 J 巡游　 M 地图',
  walk:'W A S D 行走　 E 查看建筑　 C 视角　 J 巡游　 M 地图',
  drone:'W A S D 航拍　 R Q 升降　 Shift 加速　 1 落地',
  view:'拖动环视　 4 自由航拍　 M 选择地点'
 };
 s.textContent=custom||defaults[motionMode11()];
 s.classList.add('show11');clearTimeout(deck11.tip);deck11.tip=setTimeout(()=>s.classList.remove('show11'),5400)
}
function switchSlide11(delta=0){
 const d=deck11;d.slide=(d.slide+delta+d.places.length)%d.places.length;
 let [id,label,time,weather]=d.places[d.slide];
 open6(id,false);setClimate10(weather);Object.assign(climate10,target10);
 climate10.wet=wetness11(climate10.rain);
 minutes7=time;time7();$('introPlace11').textContent=label;d.pose=[cx,cy,cz,heading,elev];d.t=0;
}
function titleTick11(dt){
 if(!deck11.intro)return;
 const d=deck11;
 d.t+=dt;let f=d.t*.073,p=d.pose;
 if(!p)return;
 const shift=4.4*Math.sin(f);
 cx=p[0]+shift*Math.cos(p[3]);cy=p[1]+shift*Math.sin(p[3]);cz=p[2]+1.19*Math.sin(f*.89);
 heading=p[3]+.044*Math.sin(f*.78);elev=p[4]+.025*Math.sin(f*.83);redraw(true)
}
function showTitle11(){
 deck11.intro=true;deck11.entered=false;
 popup11('');document.body.classList.add('title11');$('intro11').hidden=false;
 document.exitPointerLock?.();idleRide11();stopFly8();selectRoute11(null);
 history.replaceState(null,'',location.pathname+location.search);
 if(auto7)$('cycle7').click();
 switchSlide11()
}
function leaveTitle11(){
 document.body.classList.remove('title11');deck11.intro=false;
 $('intro11').hidden=true;deck11.mode='';deck11.entered=true
}
function play11(){
 leaveTitle11();rig11.third=false;
 history.replaceState(null,'','#cycle10');
 open6('row10',false);start10(true);
 hud11(true);hint11('W 骑行　 鼠标拖动环看　 C 视角　 J 巡游　 M 地图　 ? 帮助')
}
function popup11(name){
 const d=deck11;
 d.panel=d.panel===name?'':name;
 if(d.panel){document.exitPointerLock?.();idleRide11()}
 for(let el of many11('#ui11 .pop11'))el.hidden=el.id!==d.panel;
 for(let [id,panel]of [['sky11','weatherPanel11'],['config11','settingsPanel11'],['shot11','cameraPanel11']])$(id).classList.toggle('on11',panel===d.panel);
 updateOptics11();
 $('thirds11').hidden=!(d.panel==='cameraPanel11'&&$('grid11').checked);
 if(d.panel)hud11(true)
}
function displayWeather11(){
 const label=$('weather7').options[weather7].textContent,sun=itsSun11(),night=sun.Z<-.051;
 $('clock11').textContent=$('time7').value;
 $('wx11').textContent=weather7===0&&night?'晴夜':label;
 icon11($('skyIcon11'),weather7===0&&night?'moon':deck11.sky[weather7]);
 if($('weatherPanel11').hidden)return;
 $('solarStatus11').textContent='鹤岭 · '+seasonName11[season11];
 $('riseSet11').textContent='日出约 '+localMinute11(sun.sunrise)+'　日落约 '+localMinute11(sun.sunset);
 $('autoTime11').classList.toggle('on11',auto7);
 $('sunTime11').value=minutes7;$('readTime11').textContent=$('time7').value;
 $('autoWeather11').checked=$('auto10').checked;
 many11('[data-weather]').forEach(el=>el.classList.toggle('on11',+el.dataset.weather===weather7));
 many11('[data-sky]').forEach(el=>el.classList.toggle('on11',+el.dataset.sky===$('preset10').selectedIndex));
 for(let k of ['mist','wind','rain']){
  $(k+'11').value=Math.round(100*target10[k]);$(k+'Out11').value=$(k+'11').value+'%'
 }
}
function displaySettings11(){
 const dim=canvas.width+' × '+canvas.height,engine=active7?'WebGPU':load7?'准备中':'WebGL 2';
 $('timing11').textContent=[engine,dim,$('fps7').textContent].filter(Boolean).join('   ·   ');
 if(!$('cameraPanel11').hidden){
  updateOptics11();$('pixels11').textContent=dim+' 像素　·　保存当前镜头的无界面画面';
  many11('[data-lens]').forEach(el=>el.classList.toggle('on11',Math.abs(+el.dataset.lens-rig11.zoom)<.014))
 }
 if($('settingsPanel11').hidden)return;
 const q=ultra11?3:quality7;
 $('gpuToggle11').textContent=engine;$('gpuToggle11').disabled=!!fail7||load7;
 $('gpuToggle11').classList.toggle('on11',active7);
 for(const b of many11('[data-era]')){
  const selected=Boolean(+b.dataset.era)===fused;
  b.disabled=rail8();b.classList.toggle('on11',selected);b.setAttribute('aria-pressed',String(selected))
 }
 $('liveToggle11').checked=live7;$('greenToggle11').checked=$('trees').checked;
 many11('[data-level]').forEach(el=>el.classList.toggle('on11',+el.dataset.level===q));
 const info=['降低像素密度与树木细节','适合大范围漫游','完整近景与材质细节','提高内部渲染分辨率，最长边 4096 像素'];
 $('qText11').textContent=dim+'　'+info[q]+(budget11.on?' · 动态 '+Math.round(budget11.res*100)+'%':'')+(fail7?'。本机暂用 WebGL 2。':'')
}
function hud11(force=false){
 const t=performance.now(),d=deck11;
 if(!ready||!force&&t-d.hud<102)return;
 d.hud=t;
 if(!walking||d.intro||document.body.classList.contains('frame7'))return;
 const mode=motionMode11();
 if(d.mode!==mode||force){
  if(d.mode!==mode)hint11();
  d.mode=mode;
  document.body.classList.toggle('manual11',rig11.drone);
  for(let el of many11('[data-mode]')){
   const on=el.dataset.mode===(mode==='view'?'drone':mode);
   el.classList.toggle('on11',on);el.setAttribute('aria-pressed',String(on))
  }
  $('inspect11').disabled=false;$('person11').disabled=!free7();
  $('touchUp11').textContent=rig11.drone?'上升':'加速';
  $('touchBrake11').textContent=rig11.drone?'下降':mode==='walk'?'跳跃':'刹车';
  $('touch11').hidden=mode==='view'||mode==='bus'
 }
 $('person11').classList.toggle('on11',free7()&&rig11.third);
 const f=Math.round((3600-(heading+rig11.orbit)/rad)%360+360)%360;
 $('dir11').textContent=['北','东北','东','东南','南','西南','西','西北'][Math.round(f/45)%8];
 $('angle11').textContent=String(f).padStart(3,'0')+'°';
 const [near,dist]=nearestPlace11();
 const fly=fly8.get(spot6);
 $('district11').textContent=rail8()?(fly?.[1]||'鹤岭老站'):mode==='view'&&fly?fly[1]:dist<152?near.title:'鹤岭镇';
 $('velocity11').textContent=(drive11.active&&drive11.v<-.05?'R ':'')+Math.round(ride10.v*3.6);
 $('trip11').textContent=mode==='drone'||mode==='view'?'高度 '+meters11(Math.max(0,cz-(rail8()?0:ground(cx,cy)))):ride10.blocked?'前方受阻':meters11(ride10.odometer);
 displayWeather11();displaySettings11();routeHud11();tripHud11();kickHUD11();
 if(nav11.mini&&(force||nav11.dirty||t-d.lastPaint>132)){
  movingMap13.draw();nav11.dirty=false;d.lastPaint=t
 }
}
function quality11(level){
 ultra11=level===3;quality7=Math.min(2,level);
 $('quality7').selectedIndex=quality7;refreshBudget11();
 resize();hud11(true)
}
function saveFrame11(){
 const image=active7?$('wg7'):canvas;
 draw();
 image.toBlob(blob=>{
  if(!blob){toast11('浏览器未返回图像');return}
  let url=URL.createObjectURL(blob),a=document.createElement('a');
  a.download='湘锰_'+$('district11').textContent+'_'+$('clock11').textContent.replace(':','')+'_'+Date.now()+'.png';
  a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);toast11('已保存 '+image.width+' × '+image.height+' 画面')
 },'image/png')
}

function setupDeck11(){
 const on=(id,fn)=>$(id).onclick=fn;
 for(let [i,n]of deck11.sky.entries()){
  let b=document.createElement('button'),ic=document.createElement('i');
  b.dataset.weather=i;icon11(ic,n);
  b.append(ic,$('weather7').options[i].textContent);
  b.onclick=()=>{setClimate10(i);$('preset10').selectedIndex=0;displayWeather11()};
  $('conditions11').append(b)
 }
 for(let [id,title]of [['rain','降雨'],['mist','雾气'],['wind','风力']]){
  let k=document.createElement('label');k.className='toggle11';
  const input=document.createElement('input'),output=document.createElement('output');
  input.type='range';input.min=0;input.max=100;input.id=id+'11';input.setAttribute('aria-label',title);output.id=id+'Out11';
  input.oninput=()=>{let el=$(id+'10');el.value=input.value;el.dispatchEvent(new Event('input'));displayWeather11()};
  k.append(title,input,output);$('parameters11').append(k)
 }
 for(let el of many11('[data-icon]'))icon11(el,el.dataset.icon);
 for(let el of many11('[data-mode]'))el.onclick=()=>{popup11('');mode11(el.dataset.mode);hud11(true)};
 for(let el of many11('[data-exit]'))el.onclick=()=>el.closest('dialog').close();
 for(let el of many11('[data-hide]'))el.onclick=()=>popup11('');
 for(let el of many11('[data-level]'))el.onclick=()=>quality11(+el.dataset.level);
 for(let el of many11('[data-lens]'))el.onclick=()=>{rig11.zoom=+el.dataset.lens;redraw(true);displaySettings11()};
 for(let el of many11('[data-season]'))el.onclick=()=>solarChoice11(+el.dataset.season);
 for(let el of many11('[data-sky]'))el.onclick=()=>{
  $('preset10').selectedIndex=+el.dataset.sky;$('preset10').dispatchEvent(new Event('change'));hud11(true)
 };
 on('sky11',()=>popup11('weatherPanel11'));on('config11',()=>popup11('settingsPanel11'));on('shot11',()=>popup11('cameraPanel11'));
 on('person11',()=>{popup11('');changeView11();hud11(true)});
 on('inspect11',()=>{popup11('');idleRide11();inspect7()});
 on('help11',()=>{popup11('');document.exitPointerLock?.();idleRide11();$('instructions11').showModal()});
 on('hint11',()=>$('help11').click());
 on('autoTime11',()=>{$('cycle7').click();displayWeather11()});
 on('sound11',()=>startSound11());
 on('liveToggle11',()=>{$('live7').click();hud11(true)});
 for(let b of many11('[data-era]'))b.onclick=()=>{
   if(rail8()||Boolean(+b.dataset.era)===fused)return;
   idleRide11();selectRoute11(null);
   sceneDate11(Boolean(+b.dataset.era),true);hud11(true);
   toast11(fused?'已显示旧文化宫 · 原址、朝向为推定':'已切换到鹤岭广场')
 };
 on('greenToggle11',()=>{$('trees').checked=$('greenToggle11').checked;redraw(true)});
 on('miniToggle11',()=>{$('mini11').hidden=!(nav11.mini=$('miniToggle11').checked);hud11(true)});
 on('fpsToggle11',()=>{$('timing11').hidden=!$('fpsToggle11').checked});
 on('gpuToggle11',async()=>{await switch7();redraw(true)});
 on('expand11',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast11('请用浏览器全屏键切换')}});
 on('grid11',()=>{$('thirds11').hidden=!$('grid11').checked});
 on('clean11',()=>{popup11('');toggleFrame7()});
 on('capture11',saveFrame11);
 on('backTitle11',showTitle11);on('slidePrev11',()=>switchSlide11(-1));on('slideNext11',()=>switchSlide11(1));on('explore11',play11);
 $('volume11').oninput=()=>{audio11.volume=+$('volume11').value/100;if(!audio11.on)startSound11(true)};
 $('autoWeather11').onchange=()=>{$('auto10').checked=$('autoWeather11').checked;climate10.next=0};
 $('sunTime11').oninput=()=>{if(auto7)$('cycle7').click();minutes7=+$('sunTime11').value;time7();displayWeather11()};
 for(let el of many11('#ui11 input'))el.addEventListener('change',()=>el.blur());
 for(let el of many11('#ui11 button'))el.addEventListener('click',()=>el.blur());
 canvas.addEventListener('pointerdown',()=>popup11(''));
 for(let [id,dir]of [['touchUp11',1],['touchBrake11',-1]]){
  let el=$(id);
  el.onpointerdown=e=>{
   el.setPointerCapture(e.pointerId);
   if(rig11.drone)rig11.boostFly=dir;
   else if(dir>0)ride10.boost=true;
   else if(ride10.bike||drive11.active)ride10.brake=true;
   else if(!rig11.air)rig11.vertical=3.416
  };
  el.onlostpointercapture=()=>{rig11.boostFly=0;if(dir>0)ride10.boost=false;else ride10.brake=false}
 }
 on('touchBell11',bell11);
 setupTravel11();setupBook11();setupPitch11();startLens11();
 $('ui11').hidden=false;
 if(!location.hash&&!location.pathname.endsWith('map.html'))showTitle11();
 else deck11.entered=true;
 if(prefs11.has('level'))quality11(clamp(Math.floor(+prefs11.get('level')||0),0,3));
 hud11(true)
}
function hot11(e){
 if(!ready||e.metaKey||e.altKey||e.ctrlKey||document.querySelector('dialog[open]'))return;
 const k=e.key.toLowerCase(),d=deck11;
 if(!walking||document.body.classList.contains('frame7'))return;
 const catch11=()=>{e.preventDefault();e.stopImmediatePropagation()};
 if(d.intro){
  if(['enter',' ','arrowright','arrowleft','m'].includes(k)){
   catch11();if(e.repeat)return;
   if(k==='enter'||k===' ')play11();else if(k==='m')openAtlas11();else switchSlide11(k==='arrowright'?1:-1)
  }else if(k!=='tab')e.stopImmediatePropagation();
  return
 }
 if(k==='escape'&&d.panel){catch11();popup11('');return}
 if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return;
 if(nav11.mini&&['o','y','-','+','='].includes(k)){catch11();if(!e.repeat)movingMap13.command(k);return}
 const fn={m:openAtlas11,t:()=>$('sky11').click(),p:()=>$('shot11').click(),l:()=>$('sound11').click(),h:bell11,'?':()=>$('help11').click(),'/':()=>$('help11').click()}[k];
 if(fn){catch11();if(!e.repeat)fn()}
}
window.addEventListener('keydown',hot11,true);
window.addEventListener('keydown',e=>{
 if($('detail7').open&&e.key.toLowerCase()==='e'&&!e.repeat){e.preventDefault();$('detail7').close();e.stopImmediatePropagation();return}
 if(document.querySelector('.dialog11[open]'))e.stopImmediatePropagation()
},true);
window.addEventListener('hashchange',()=>{if(ready&&deck11.intro)leaveTitle11()});
for(let el of many11('dialog'))el.addEventListener('close',()=>{if(ready){idleRide11();redraw(true);hud11(true)}});
