def ev(fr):
    th=[]
    for i,f in enumerate(fr):
        for ch in f:
            th.append(ch)
    # convert to pin counts
    pins=[];fi=[]
    for i,f in enumerate(fr):
        start=len(pins);prev=0
        for k,ch in enumerate(f):
            if ch=='X':v=10
            elif ch=='/':v=10-prev
            elif ch in '-G':v=0
            else:v=int(ch)
            pins.append(v);prev=v if ch!='X' else 0
        fi.append(start)
    cum=[];t=0
    for i in range(10):
        s=fi[i]
        if i<9:
            if fr[i]=='X':t+=10+pins[s+1]+pins[s+2]
            elif len(fr[i])==2 and fr[i][1]=='/':t+=10+pins[s+2]
            else:t+=pins[s]+pins[s+1]
        else:t+=sum(pins[s:])
        cum.append(t)
    return cum
D={
1:["9/ X 8- X 8- X X 7/ X 7/X","X X 8- 7- 8- 5/ 9/ 9/ 6/ X9-","9- 8/ X 9- 72 81 72 9- 44 4/9","7/ X 6/ X 71 X G/ X X X72","6/ X G7 X 9- 7/ X X X 72","X X 7/ 9/ X X 63 X 8- 71","8/ 63 X 8- X 9- 6/ 9- 8- 9/7","X 9/ 9/ 81 8/ 8/ 9/ 81 54 X8/"],
2:["8/ 9/ 6/ 9/ X 9/ 8/ 8- 9- 8/X","7- X 81 9/ 9/ 8- 81 9/ X 7-","G/ G8 X 63 81 8/ 7/ X 9/ 9/G","X X 9- 9/ 9- 8/ 9- X X XXX","9/ 63 G- X X 9/ 62 8- 71 X81","71 8/ 9- 63 X G8 9- G9 9- 8-","7/ 72 81 9/ 6/ 8/ 9/ 8- 7/ X81","X X 72 7/ 81 9/ 9/ 8/ 72 9-"]}
for g,rows in D.items():
    for r in rows:
        c=ev(r.split());print(g,c[-1],c)
