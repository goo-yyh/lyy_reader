# HTTP 方法

Source: https://courses.joshwcomeau.com/joy-of-react/10-javascript-primer/16-http-methods

HTTP协议执行了一些"方法",在提出请求时可以使用:

- 快点
- 职位
- 点点
- 卡塔尔
- 迪莱特

当我们提出网络请求时,我们指定它应该使用哪种方法. 您可以把它想成几乎像 URL 的一部分; a `GET` 请求 `https://hello.com` 是一种不同的“目的地”而不是“目的地”。 `POST` 请求 `https://hello.com`.

这些方法向API表明,我们的请求应该以某种方式处理. **For the most part, these are about following conventions.** 但是它们之间有一些技术差异.

> API 术语
>
> 在此课中,我将使用“API”一词来指代接收和处理我们网络请求的后端服务器。
>
> API代表“应用程序编程接口”,它指我们可以用来与更大的系统通信的接口。
>
> 例如,我们的后端服务器可能会提供少数路线,例如:
>
> - /api/联系
> - / api/ 搜索
> - /api/登录
>
> 你可以想象这些路线 像大大楼的门。 该建筑只能通过这些门进入.
>
> 同样, React “API”可以通过它提供的方法获取,例如:
>
> - React使用状态
> - React使用效果
> - reactDOM.create Root.
>
> 这可能令人困惑,因为“API”一词经常被广泛使用,但它总是指一个较大系统的暴露部分。

## 公约

按惯例,我们应使用下列方法:

### 快点

当 *retrieving information* 从API。 例如,此请求将获取搜索结果列表:

```
GET /api/search?query=cats
```

传统上,“GET”是默认方法,如果没有具体说明方法,将使用。

### 职位

那个 `POST` 当 *creating something new*。例如,登记新账户或提交联系表(创建电子邮件)。

```
POST /api/register
```

### 点/点

那个 `PUT` 使用方法时 *modifying an existing thing*。例如,重置密码或编辑社交媒体帖子。

```
PUT /api/message/a1b2c3
```

那个 `PATCH` 方法是一种稍新的方法,它服务于相同的语义目的:修改一个已有的东西. 区别在于我们发送的信息较少 `PATCH`.

假设我们在编辑一个用户:

- 与
  
  点点
  
  ,我们发送一个完整的用户对象,包含所有属性。 我们在数据库中“推”这个新用户,取代旧用户。
- 与
  
  卡塔尔
  
  我们只发送正在改变的属性。 我们正在补补现有的用户, 就像补补一双牛仔裤。

我们以后会更多地了解如何将数据附到我们的请求中。

### 迪莱特

毫不奇怪, `DELETE` 用于 *deleting an existing thing*。例如,删除一个社交媒体文章。

```
DELETE /api/message/a1b2c3
```

## 技术差异

单靠HTTP方法并不能真正“做什么”。 由后端开发商决定如何响应PUT请求或DELETE请求. 一个混乱的邪恶的后端开发者可以很容易地将其连接起来,以便 `DELETE` 用于创建新的实体,以及 `POST` 删除它们。

之所以存在这些方法,主要是因为使我们能够区分对同一路线的不同要求。 例如, `/api/user` 路由可以用来处理所有 CRUD 吗 ? 操作 :

- 获取: 获取特定用户
- POST: 创建一个新用户
- PUT/ PATCH: 修改特定用户
- DELETE: 删除特定用户

说到这里 *is* 需要认识到的重要技术差异: **GET methods don't support body parameters.***

在提出POST/PUT/PATCH/DELETE请求时,我们可以将补充数据指定为请求“机构”:

```
POST /api/user
  body: {
    email: 'hello@there.com',
    name: 'coolperson1234'
  }
```

如果我们把网络请求当作邮件发送的信件,则正文就是信本身的内容,就是被发送的东西. 这有时被称为“负载”。

我们发送请求时不能包括尸体 请求总是空信封

与 GET 请求一起发送数据的唯一方式是将其以查询参数的形式纳入URL:

```
GET /api/user?email=hello@there.com&name=coolperson1234
```

据我所知,这是GET和所有其他方法(POST/PUT/PATCH/DELETE)的主要技术区别.

要清楚的是,构建API的后端开发者负责选择每个路由使用的方法. 他们配置了API,我们按照他们的规格使用. *
