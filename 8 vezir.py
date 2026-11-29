import random
import time

N = 10                  # Popülasyon büyüklüğü (Sabit)
CROSSOVER_RATE = 0.60   # %60 Çaprazlama (Sabit)
MUTATION_RATE = 0.1    # ~80-110 iterasyon bandında çözüm için dengeli oran
MAX_ITER = 500         # ~100 iterasyon civarı hak

def ceza_hesapla(birey):
    ceza = 0
    for i in range(8):
        for j in range(i + 1, 8):
            if abs(i - j) == abs(birey[i] - birey[j]):
                ceza += 1
    return ceza

def caprazla(p1, p2):
    if random.random() > CROSSOVER_RATE:
        return p1[:]
    a, b = sorted(random.sample(range(8), 2))
    cocuk = [None] * 8
    cocuk[a:b] = p1[a:b]
    kalanlar = [g for g in p2 if g not in cocuk]
    idx = 0
    for i in range(8):
        if cocuk[i] is None:
            cocuk[i] = kalanlar[idx]
            idx += 1
    return cocuk

def mutasyon(birey):
    if random.random() > MUTATION_RATE:
        return birey
    b = birey[:]
    i, j = random.sample(range(8), 2)
    if random.choice(["swap", "insert"]) == "swap":
        b[i], b[j] = b[j], b[i]
    else:
        b.insert(j, b.pop(i))
    return b

def tahta_ciz(iterasyon, birey, ceza):
    print(f"=== İTERASYON {iterasyon:3d} | Kromozom: {birey} | Ceza: {ceza} ===")
    print("    a  b  c  d  e  f  g  h")
    print("  +------------------------+")
    for satir in range(8, 0, -1):
        satir_str = f"{satir} |"
        for sutun in range(8):
            if birey[sutun] == satir:
                satir_str += " ♛ "
            else:
                satir_str += " · " if (satir + sutun) % 2 == 0 else " ▪ "
        print(satir_str + f"| {satir}")
    print("  +------------------------+\n")

def calistir(gecikme=0.05):
    populasyon = [random.sample(range(1, 9), 8) for _ in range(N)]
    
    for iterasyon in range(1, MAX_ITER + 1):
        populasyon.sort(key=ceza_hesapla)
        en_iyi = populasyon[0]
        en_iyi_ceza = ceza_hesapla(en_iyi)
        
        # Her iterasyonda tahtayı çiz
        tahta_ciz(iterasyon, en_iyi, en_iyi_ceza)
        
        if en_iyi_ceza == 0:
            print(f"✔ ÇÖZÜM {iterasyon}. İTERASYONDA BULUNDU!")
            return en_iyi, 0, iterasyon
        
        # Tüm popülasyondan rastgele 2 ebeveyn seç
        p1, p2 = random.sample(populasyon, 2)
        cocuk = mutasyon(caprazla(p1, p2))
        
        # Strateji: En kötüyü yer değiştir
        if ceza_hesapla(cocuk) <= ceza_hesapla(populasyon[-1]):
            populasyon[-1] = cocuk
            
        time.sleep(gecikme)  # Tahtaların akışını rahat izlemek için (0 yapılabilir)
        
    populasyon.sort(key=ceza_hesapla)
    son_ceza = ceza_hesapla(populasyon[0])
    print(f"✖ {MAX_ITER} iterasyon tamamlandı. En iyi ceza: {son_ceza}")
    return populasyon[0], son_ceza, MAX_ITER

calistir(gecikme=0.05)