User uploads -> DOcument 
System Chunks Document into sevral chnks  and after tht start upkoading  one by one each chnk on queue wiht retry mechanisjm after every chunk is uplaoded on queue then from there
it will be uplaoded to data base wen db uplaod will alsays be succesfulll as on queue every data is already available after that 


now we hve a strcit prompt like you are a document reder and you what you can do is  generate answe only from the document contnetn 


and then if user querues then it  gets conerted in embeddings and that emdddings knn is matched with stored db  and then resutls get fethced from there 


/* Upload → Queue → Worker → Chunk → Embed → DB */


Worker of BullMQ
1. PDF1 uthayega
2. uspar full pipeline chaleyega:
   parse → chunk → embedding → store
3. PDF1 complete
4. PDF2 uthayega
5. same process
6. PDF3 ...